function Header() {

    return (
        <>
            <header>
                <div className='nav-0'>
                    <img src='https://www.bmw.in/content/dam/bmw/common/images/logo-icons/BMW/BMW_Grey-Colour_RGB.svg.asset.1756199978277.svg' alt='logo' />
                </div>

                <div className='nav-1'>
                    <ul>
                        <li>All model</li>
                        <li>Electric</li>
                        <li>
                            <select>
                                <option    defaultValue ='aa' disabled >selectes</option>
                                <option value="buy">Buy New Vehicle</option>
                                <option value="configure">Configure Your Own</option>
                                <option value="offers">Current Offers</option>
                                <option value="store">BMW Connected Drive Store</option>
                            </select>
                        </li>
                        <li>
                            <select>
                                <option value="owner" ><h1>Owner</h1></option>
                                <option value="service">BMW Service</option>
                                <option value="financial">BMW Financial Services</option>
                                <option value="connected">BMW Connected Drive Store</option>
                            </select>
                        </li>
                    </ul>
                </div>

                <div className='nav-2'>
                    <ul>
                        <li><i className="fa-regular fa-circle-user"></i></li>
                        <li><i className="fa-solid fa-cart-shopping"></i></li>
                        <li><i className="fa-solid fa-heart"></i></li>
                        <li><i className="fa-solid fa-location-dot"></i></li>
                    </ul>
                </div>
            </header>
        </>
    )
}
export default Header;