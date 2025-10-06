import { Link } from "react-router-dom";

function Card(props){

    return(
        <>
        <div className="card">

            <img className="card-img-top" src={props.img} alt="Card" />

            <div className="card-body">
                <h4 className="card-title">{props.id}. {props.name}</h4>
                <p className="card-text">Rs.{props.price}</p>
                <h6>Category : {props.category}</h6>
                <a href="a" className="btn btn-primary">See Profile</a>
                <br></br>
                <Link to={`/productd/${props.id}`}>Read More</Link>
            </div>

        </div>
        </>
    )
}
export default Card;