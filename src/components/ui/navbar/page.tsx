import React from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import Link from "next/link";
import { ShoppingCartIcon, UserIcon } from "lucide-react";

export default function Navbar() {
    return <>
    <nav className="bg-gray-100 text-2xl font-semibold py-3">
        <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
                <h1><Link href={'/'} >ShopMart</Link></h1>
                <NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link href="/products">Products</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link href="/categories">Categories</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link href="/brands">Brands</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
<div className="flex items-center">
    <DropdownMenu>
  <DropdownMenuTrigger asChild>
    <UserIcon></UserIcon>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuLabel>My Account</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <Link href={'/profile'}><DropdownMenuItem>Profile</DropdownMenuItem></Link>
      <Link href={'/login'}><DropdownMenuItem>Login</DropdownMenuItem></Link>
      <Link href={'/register'}><DropdownMenuItem>egister</DropdownMenuItem></Link>
      <DropdownMenuItem>Logout</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>
<div className="relative">
    <Link href={'/cart'}>
    <ShoppingCartIcon/>
<Badge className="absolute -top-3 -end-3 h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">0</Badge></Link>
</div>
</div>
            </div>
        </div>

    </nav>
    
    
    </>
}