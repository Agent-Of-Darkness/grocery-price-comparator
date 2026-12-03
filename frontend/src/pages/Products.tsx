import React from 'react'

export default function Products() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">Product 1</div>
        <div className="p-4 bg-white rounded shadow">Product 2</div>
        <div className="p-4 bg-white rounded shadow">Product 3</div>
      </div>
    </div>
  )
}
