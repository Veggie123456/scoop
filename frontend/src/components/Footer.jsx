import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Twitter, 
  Github, 
  Discord, 
  Telegram,
  ExternalLink
} from 'lucide-react'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { name: 'Twitter', href: 'https://twitter.com/meteora_launchpad', icon: Twitter },
    { name: 'Discord', href: 'https://discord.gg/meteora-launchpad', icon: Discord },
    { name: 'Telegram', href: 'https://t.me/meteora_launchpad', icon: Telegram },
    { name: 'GitHub', href: 'https://github.com/meteora-launchpad', icon: Github },
  ]

  const footerLinks = [
    { name: 'HOME', href: '/' },
    { name: 'ADVANCED', href: '/advanced' },
    { name: 'TERMS', href: '/terms' },
    { name: 'PRIVACY', href: '/privacy' },
  ]

  return (
    <footer className="bg-pink-50 dark:bg-gray-900 border-t border-pink-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                Meteora Launchpad
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
              Launch tokens with instant DLMM trading, auto-minted NFTs, and creator rewards. 
              The future of token launches on Solana.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-pink-500 hover:bg-pink-50 dark:hover:bg-gray-700 transition-colors"
                    aria-label={link.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Platform
            </h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/launch" 
                  className="text-gray-600 dark:text-gray-400 hover:text-pink-500 transition-colors"
                >
                  Launch Token
                </Link>
              </li>
              <li>
                <Link 
                  to="/projects" 
                  className="text-gray-600 dark:text-gray-400 hover:text-pink-500 transition-colors"
                >
                  Browse Projects
                </Link>
              </li>
              <li>
                <Link 
                  to="/rewards" 
                  className="text-gray-600 dark:text-gray-400 hover:text-pink-500 transition-colors"
                >
                  Creator Rewards
                </Link>
              </li>
              <li>
                <Link 
                  to="/profiles" 
                  className="text-gray-600 dark:text-gray-400 hover:text-pink-500 transition-colors"
                >
                  Profiles
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://docs.meteora-launchpad.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-pink-500 transition-colors flex items-center"
                >
                  Documentation
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
              <li>
                <a 
                  href="https://github.com/meteora-launchpad" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-pink-500 transition-colors flex items-center"
                >
                  GitHub
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
              <li>
                <a 
                  href="https://discord.gg/meteora-launchpad" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-pink-500 transition-colors flex items-center"
                >
                  Discord
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
              <li>
                <a 
                  href="https://t.me/meteora_launchpad" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-pink-500 transition-colors flex items-center"
                >
                  Telegram
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-pink-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-pink-500 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © {currentYear} Meteora Launchpad. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}







