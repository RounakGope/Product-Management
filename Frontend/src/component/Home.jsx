import React, { useEffect, useState } from 'react';
import productService from '../service/product.service';
import { Link } from 'react-router-dom';
const Home=()=>{
    const [productList,setProductList]=useState([]);

    useEffect(()=>{
        init();
    
    },[]);

    const init=()=>{
        productService.getAllProduct().then((res)=>{//The .then is used to 
        // handle the result of the asynchronous getAllProduct() call. When the API 
        // request completes successfully, 
        // the function inside .then runs, 
            console.log(res.data);
            setProductList(res.data);

        }).catch((error)=>{
            console.log(error);
        });
    }

    const [msg,setMsg]=useState('');
    const deleteProduct=(id)=>{
        productService.deleteProduct(id).then
        ((res)=>{
            
setMsg("Product Deleted Succesfully");
init();

        }).catch((error)=>{
console.log(error);
         })
};



    return(
        <>
        <div className="container">
            <div className="row">
                <div className="col-md-12">
                    <div className="card">
                       < div className="card-header fs-3 text-center">
                       <h1>All Product List
                        {
                            msg && <p className="fs-4 text-center text-success">{msg}</p>
                        }
                       </h1>
                       </div>
                        <div className="card-body">
                        <table className="table">
                           <thead>
    
                             <tr>
                               <th scope="col">Sl NO.</th>
                               <th scope="col">Product </th>
                               <th scope="col">Description</th>
                               <th scope="col">Price</th>
                               <th scope="col"> Status</th>
                               <th scope="col">Action</th>
                             </tr>
                           </thead>
                           <tbody>
                               {
                                productList.map((p,num)=>{
                                    return (
                                        <tr>

                                            <td>{num + 1}</td>
                                            <td>{p.productName}</td>
                                            <td>{p.description}</td>
                                            <td>{p.price}</td>
                                            <td>{p.status}</td>
                                            <td>
                                                <Link to={"editProduct/" + p.id} className="btn btn-sm btn-primary">Edit</Link>
                                                <button onClick={() => deleteProduct(p.id)} className="btn btn-sm btn-danger ms-2">  Delete</button>
                                            </td>

                                        </tr>

                                    );
                                })
    }
    
    
  </tbody>
</table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )

}
export default Home
    
