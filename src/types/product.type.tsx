export enum Collection {
  SUMMER = "SUMMER",
  WINTER = "WINTER",
  KIDS = "KIDS",
  COMFORT = "COMFORT"
}

export type ProductType = {
  id: number,
  name: string,
  description: string,
  imageUrl: string,
  collection: Collection,
  price: number
}