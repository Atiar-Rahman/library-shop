

const Footer = () => {
    return (
        <div className="grid grid-cols-1 sm:text-center md:grid-cols-2 my-10 gap-4 bg-gray-400 md:bg-gray-200 p-4 rounded-lg">
            <h1>My App</h1>
            <div className="">
                <p>© 2024 My App. All rights reserved.</p>  
                <p>Contact us at info@myapp.com</p>
                <p>Follow us on social media!</p>
                <img src="social-media-icon.png" alt="Social Media Icon" />
            </div>
        </div>
    );
};

export default Footer;