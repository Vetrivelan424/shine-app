import Link from "next/link";

const Navbar = () => {
    return(
        <nav className="flex justify-between items-center p-4">
            <div>
                <Link href="/home">Shine App</Link>
            </div>
            <div className="flex justify-center items-center gap-5" >
                <Link href="/home">Home</Link>
                <Link href="/about">About</Link>
                <Link href="/list">List</Link>
                <Link href="/cart">Cart</Link>
            </div>
            <div className="flex justify-center items-center gap-5">
                <Link className="btn" href="">Login</Link>
                <Link className="btn" href="">Signup</Link>
            </div>
        </nav>
    )
}

export default Navbar;