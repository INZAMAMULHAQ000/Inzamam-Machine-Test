export const PRODUCT_API https://dummyjson.com/products
export async function Fetchproducts() {
    const res = await fetch(PRODUCT_API)
    if (!res.ok) throw new
    Error ("Failed to fetch products")
    const json = await res.json
    return json.products;
} 
