import { ProductI } from "@/interfaces";
import { log } from "console";
import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from "next/image";
import { HeartIcon, Star } from "lucide-react";
import MyStarIcon from "@/components/ui/myStarIcon/myStarIcon";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function Products() {
  const response = await  fetch ('https://ecommerce.routemisr.com/api/v1/products')
  const {data:products} : {data : ProductI[]} = await response.json()
   console.log(products);
   

    return<>
    <div className="my-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
        {products.map((product)=><div key={product.id}>
        <Link href={'/products/'+product.id}><Card>
  <CardHeader>
    <Image src={product.imageCover} className="w-full" alt="" height={300} width={300} />
    <CardDescription>{product.brand.name}</CardDescription>
    <CardTitle>{product.title.split(' ',2).join(' ')}</CardTitle>
    <CardDescription>{product.category.name}</CardDescription>
  </CardHeader>
  <CardContent>
    <div className="flex">
        <MyStarIcon/>
        <MyStarIcon/>
        <MyStarIcon/>
        <MyStarIcon/>
        <MyStarIcon/>
        <p className="pl-2">({product.ratingsAverage})</p>
        </div>
        <p className="pt-1">price : <span className="font-bold">{product.price}</span> EGP</p>
  </CardContent>
  <CardFooter className="gap-2">
    <Button className="grow" >Add To Cart</Button>
    <HeartIcon/>
  </CardFooter>
</Card></Link>
</div>)}
    </div>
    </>
}