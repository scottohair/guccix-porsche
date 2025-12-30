import { NextRequest, NextResponse } from 'next/server'
import { exec } from 'child_process'
import { promisify } from 'util'
import path from 'path'
import fs from 'fs/promises'

const execAsync = promisify(exec)

// Sync status tracking
let syncStatus: {
  status: 'idle' | 'running' | 'completed' | 'error'
  lastSync: string | null
  productsCount: number
  error: string | null
} = {
  status: 'idle',
  lastSync: null,
  productsCount: 0,
  error: null,
}

export async function GET() {
  // Return current sync status
  return NextResponse.json(syncStatus)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { category, limit = 50, all = false } = body

    // Validate request
    if (!category && !all) {
      return NextResponse.json(
        { error: 'Please specify a category or use all=true' },
        { status: 400 }
      )
    }

    // Check if sync is already running
    if (syncStatus.status === 'running') {
      return NextResponse.json(
        { error: 'Sync already in progress' },
        { status: 409 }
      )
    }

    // Update status
    syncStatus.status = 'running'
    syncStatus.error = null

    // Build command
    const scriptPath = path.join(process.cwd(), 'scripts', 'gucci_scraper.py')
    const outputPath = path.join(process.cwd(), 'data', 'scraped_products.json')

    // Ensure data directory exists
    await fs.mkdir(path.join(process.cwd(), 'data'), { recursive: true })

    let command = `python3 ${scriptPath}`

    if (all) {
      command += ' --all'
    } else if (category) {
      command += ` --category ${category}`
    }

    command += ` --limit ${limit} --output ${outputPath}`

    console.log(`Running sync: ${command}`)

    // Execute scraper (async, don't wait)
    execAsync(command)
      .then(async ({ stdout, stderr }) => {
        console.log('Scraper output:', stdout)
        if (stderr) console.error('Scraper stderr:', stderr)

        // Read results and update status
        try {
          const data = await fs.readFile(outputPath, 'utf-8')
          const products = JSON.parse(data)
          syncStatus.productsCount = products.length
          syncStatus.status = 'completed'
          syncStatus.lastSync = new Date().toISOString()
        } catch (e) {
          syncStatus.status = 'completed'
          syncStatus.lastSync = new Date().toISOString()
        }
      })
      .catch((error) => {
        console.error('Scraper error:', error)
        syncStatus.status = 'error'
        syncStatus.error = error.message
      })

    return NextResponse.json({
      message: 'Sync started',
      status: syncStatus.status,
    })
  } catch (error) {
    console.error('Sync error:', error)
    syncStatus.status = 'error'
    syncStatus.error = error instanceof Error ? error.message : 'Unknown error'

    return NextResponse.json(
      { error: 'Failed to start sync' },
      { status: 500 }
    )
  }
}

// Manual product import endpoint
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { products } = body

    if (!Array.isArray(products) || products.length === 0) {
      return NextResponse.json(
        { error: 'Please provide an array of products' },
        { status: 400 }
      )
    }

    // Validate and transform products
    const transformedProducts = products.map((product: Record<string, unknown>) => ({
      id: product.id || `manual_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      gucci_id: product.gucci_id || 'manual',
      name: product.name || 'Unknown Product',
      description: product.description || '',
      category: product.category || 'accessories',
      gucci_price: Number(product.gucci_price) || 0,
      guccix_price: Number(product.gucci_price) * 2 || 0, // 2x markup
      images: product.images || [],
      sizes: product.sizes || ['One Size'],
      colors: product.colors || ['Default'],
      inventory: product.inventory || 100,
      collection: product.collection || 'signature',
      active: true,
      created_at: new Date().toISOString(),
    }))

    // Save to data file
    const outputPath = path.join(process.cwd(), 'data', 'manual_products.json')
    await fs.mkdir(path.join(process.cwd(), 'data'), { recursive: true })
    await fs.writeFile(outputPath, JSON.stringify(transformedProducts, null, 2))

    return NextResponse.json({
      message: 'Products imported successfully',
      count: transformedProducts.length,
      totalValue: transformedProducts.reduce((sum: number, p: { guccix_price: number }) => sum + p.guccix_price, 0),
    })
  } catch (error) {
    console.error('Import error:', error)
    return NextResponse.json(
      { error: 'Failed to import products' },
      { status: 500 }
    )
  }
}
