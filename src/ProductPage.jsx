import { Component } from "react";
import { Link, useParams } from "react-router-dom";

export default function ProductPageWrapper() {
    const { id } = useParams();
    return <ProductPage id={id} />
}

class ProductPage extends Component {
    constructor(props) {
        super(props)

        this.state = { product: null }
    }

    getProduct = async (id) => {
        try {
            const response = await fetch(`https://dummyjson.com/products/${id}`)
            if (!response.ok) {
                throw new Error
            }
            const data = await response.json();
            this.setState({ product: data });
        } catch (err) {
            console.log(err);
        }
    }

    componentDidMount = () => {
        this.getProduct(this.props.id);
    }

    render() {
        return (
            <div className="product">
                <p>Название: {this.state.product?.title}</p>
                <p>Описание: {this.state.product?.description}</p>
                <p>Категория: {this.state.product?.category}</p>
                <p>Рейтинг: {this.state.product?.rating}</p>
                <p>Цена: {this.state.product?.price}</p>
                <p>Бренд: {this.state.product?.brand}</p>
                <img src={this.state.product?.images?.[0]} alt={this.state.product?.title} />
                <Link to='/' className="back-btn">Назад</Link>
            </div>
        )
    }
}