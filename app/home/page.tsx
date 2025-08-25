import Image from "next/image";
import Link from "next/link";
import home_img from "../../public/home-img.avif"

const Home = () => {
    return(
        <div className="flex justify-center items-center m-auto w-full mt-16 gap-5">
            <Image src={home_img} alt="home page image" width={500} height={500} style={{borderRadius: "25px"}} priority/>
            {/* <Image src="/home-img.avif" alt="home page image" width={500} height={500} style={{borderRadius: "25px"}} priority/> */}
            <div className="flex flex-col justify-start items-start gap-3">
                <h1 className="font-bold text-3xl">Glow <span className="text-pink-600">Naturally</span>. </h1>
                <h1 className="font-bold text-3xl">Beauty That Inspires Confidence</h1>
                <p className="">Discover premium skincare, haircare, and wellness products crafted for every skin type.</p>
                <Link className="btn" href="/list">Shop Now</Link>
                <div>
                </div>
            </div>
        </div>
    )
}

export default Home;