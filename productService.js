const fetchAllProducts = () =>{
    return "fetching all products";
}

const fetchProductById = (id) => {
    return `fetching product with id: ${id}`;
}

const createProduct = () =>{
    return "Adding new product";
}

module.exports = {
    fetchAllProducts,
    fetchProductById,
    createProduct
}