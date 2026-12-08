
import { StaticImageData } from "next/image"
import dummyImg from "@/assets/dummy_img.webp"

export type Perfume = {
    name: string
    image: StaticImageData
    brand: string
    scent: string
    rating: number
    isFavourite: boolean
    year: number
    gender: "men" | "women" | "unisex"
}

export const perfumes: Perfume[] = [
    {
        name: "Sauvage",
        image: dummyImg,
        brand: "Dior",
        scent: "Fresh",
        rating: 4.8,
        isFavourite: true,
        year: 2015,
        gender: "men",
    },
    {
        name: "Bleu de Chanel",
        image: dummyImg,
        brand: "Chanel",
        scent: "Citrus",
        rating: 4.9,
        isFavourite: false,
        year: 2010,
        gender: "men",
    },
    {
        name: "Acqua di Gio",
        image: dummyImg,
        brand: "Giorgio Armani",
        scent: "Aquatic",
        rating: 4.7,
        isFavourite: true,
        year: 1996,
        gender: "men",
    },
    {
        name: "Eros",
        image: dummyImg,
        brand: "Versace",
        scent: "Mint",
        rating: 4.6,
        isFavourite: false,
        year: 2012,
        gender: "men",
    },
    {
        name: "Black Opium",
        image: dummyImg,
        brand: "Yves Saint Laurent",
        scent: "Coffee",
        rating: 4.8,
        isFavourite: true,
        year: 2014,
        gender: "women",
    },
    {
        name: "Libre",
        image: dummyImg,
        brand: "Yves Saint Laurent",
        scent: "Lavender",
        rating: 4.7,
        isFavourite: false,
        year: 2019,
        gender: "women",
    },
    {
        name: "La Vie Est Belle",
        image: dummyImg,
        brand: "Lancôme",
        scent: "Iris",
        rating: 4.9,
        isFavourite: true,
        year: 2012,
        gender: "women",
    },
    {
        name: "Stronger With You",
        image: dummyImg,
        brand: "Emporio Armani",
        scent: "Chestnut",
        rating: 4.6,
        isFavourite: false,
        year: 2017,
        gender: "men",
    },
    {
        name: "Good Girl",
        image: dummyImg,
        brand: "Carolina Herrera",
        scent: "Jasmine",
        rating: 4.8,
        isFavourite: true,
        year: 2016,
        gender: "women",
    },
    {
        name: "Oud Wood",
        image: dummyImg,
        brand: "Tom Ford",
        scent: "Oud",
        rating: 4.7,
        isFavourite: false,
        year: 2007,
        gender: "unisex",
    },
]