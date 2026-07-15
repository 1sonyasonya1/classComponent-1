import { Component } from "react";
import { Link } from "react-router-dom";

export default class List extends Component {
    constructor(props) {
        super(props);

        this.state = {
            products: [],
            page: 1,
            total: 0,
        }
    }

    getProducts = async () => {
        try {
            const skip = (this.state.page - 1) * 12
            const response = await fetch(`https://dummyjson.com/products?limit=12&skip=${skip}`)
            if (!response.ok) {
                throw new Error
            }
            const data = await response.json();
            this.setState({ products: data.products, total: data.total });
        } catch (err) {
            console.log(err);
        }
    }

    componentDidMount() {
        this.getProducts();
    }

    goToPage = (page) => {
        if (page < 1) return;
        if (page > Math.ceil(this.state.total / 12)) return;
        this.setState({ page: page }, () => { this.getProducts() });
    }

    render() {
        return (
            <>
                {this.state.products?.map((product, index) => (
                    <Link
                        key={product.id}
                        className="wrapper"
                        to={`/products/${product.id}`}
                    >
                        <p>{product.title}</p>
                        <p>{product.description}</p>
                        <p>{product.price}</p>
                        <img src={product.images[0]} alt={product.title} />
                    </Link>

                ))}
                <div className="buttons">
                    <button onClick={() => this.goToPage(this.state.page - 1)}>Назад</button>
                    <button onClick={() => this.goToPage(this.state.page + 1)}>Вперед</button>
                </div>
            </>
        )
    }
}