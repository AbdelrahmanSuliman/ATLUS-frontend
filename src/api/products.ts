import axios from '@/utils/axios'

export const getAllProducts = async () => {
    const res = await  axios.get('/products')
    return res.data.products
}

export const getProductById = async (id: number) => {
    const res = await axios.get(`/products/${id}`)
    return res.data
}