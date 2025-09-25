import axios from "axios";
const API_URL="http://localhost:8080"
class ProductService{

    saveProduct(product){
        return axios.post(API_URL+"/saveProduct",product);

    }
    getAllProduct(){
        return axios.get(API_URL+"/getAll");


    }
    getProductByID(id){
        return axios.get(API_URL+"/"+id)

    }
    deleteProduct(id)
    {
        return axios.get(API_URL+"/delete/"+id)
    }
    editProduct(product,id)
    {
    return axios.put(API_URL+"/edit/"+id,product);
    }


}
export default new ProductService;