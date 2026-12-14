//from api (nada)
export interface Product {
    id: string //1
    name: string//2
    category: string//3
    tagline?: string//4
    shortDescription: string//5
    fullDescription?: string//6
    price: number | string//7
    mainImage: string//8
    gallery?: string[]//9
}