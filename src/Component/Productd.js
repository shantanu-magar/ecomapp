import { useNavigate, useParams } from "react-router-dom";
import { useApi } from "../useApi";


function Productd (){

    const navigate = useNavigate();
    const params= useParams();
    console.log(params.pid);


    const{products} = useApi(`http://localhost:3000/products/${params.pid}`);
    console.log(products);

    return(
    <>
    {/* <p>product detail</p>
    <h2>{products.id}</h2>
    <h2>{products.name}</h2>
    <h2>{products.price}</h2>
    <h2>{products.category}</h2> */}

    <div className="card" style={{width: 400}}>
      <img className="..." src={products.img} alt="..."/>
      <div className="card-body">
        <h5 className="card-title">iphone </h5>
        <p className="card-text">{products.name}</p>
        <p className="card-text">{products.price}</p>
        <p className="card-text">{products.category}</p>
        <a href="a" className="btn btn-primary">Add to cart</a><br/>
        <button className="btn btn-primary"
        onClick={()=>setTimeout(()=>{navigate('/home')},3000)}>Go Back</button>
      </div>
    </div>
    </>

        );
    }
export default Productd;