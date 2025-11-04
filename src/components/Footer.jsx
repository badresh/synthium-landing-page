import { resourcesLinks, communityLinks, platformLinks } from "../constants"
import { InstagramIcon, Linkedin, Twitter } from "lucide-react"

const Footer = () => {
  return (
    <footer className="mt-20 border-t py-10 border-neutral-700">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
                <h3 className="text-md font-semibold mb-4">Resources</h3>
                <ul className="space-y-2">
                    {resourcesLinks.map((link, index)=>(
                        <li key={index}>
                            <a href={link.href} className="text-neutral-300 hover:text-white">{link.text}</a>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h3 className="text-md font-semibold mb-4">Platform</h3>
                <ul className="space-y-2">
                    {platformLinks.map((link, index)=>(
                        <li key={index}>
                            <a href={link.href} className="text-neutral-300 hover:text-white">{link.text}</a>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h3 className="text-md font-semibold mb-4">Community</h3>
                <ul className="space-y-2">
                    {communityLinks.map((link, index)=>(
                        <li key={index}>
                            <a href={link.href} className="text-neutral-300 hover:text-white">{link.text}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
        <div className="flex justify-between mt-20 w-full border-t py-10 border-neutral-700">
            <a href="#">Terms & Conditions</a>
            <div className="flex align-center justify-evenly gap-4  px-2">
                    <InstagramIcon/><Linkedin/><Twitter/>
            </div>
            <p> © {new Date().getFullYear()} Badresh Balaji. All rights reserved</p>
        </div>

    </footer>
  )
}

export default Footer