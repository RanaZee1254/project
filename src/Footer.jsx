import React from 'react'

const Footer = () => {
  return (
  <>
    <div className="flex justify-between items-center p-4 bg-gray-800 text-white">
       <ul>
        <h1>Explore for more</h1> 
        <li>About Us</li> 
        <li>Contact</li>
        <li>Privacy Policy</li>
        </ul>
        <ul>
        <h1>Follow us on</h1>
        <li>LinkedIn</li>
        <li>Twitter</li>
        <li>Facebook</li>
        </ul>
        <ul>
        <h1>Subscribe to our newsletter</h1>
        <li><input type="email" placeholder="jobHunters@hotmail.com" className="p-2 rounded border-white"/></li>
        <li><button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded">Subscribe</button></li>
        </ul>
     </div>
     <div className="text-center p-4 bg-gray-900 text-white">
        <br/>
        <p>&copy; 2026 @ Job Hunters. All rights reserved.</p>
        <p>Contact us at info@jobHunters.com</p>
    </div>
 </> 
 )
}

export default Footer
