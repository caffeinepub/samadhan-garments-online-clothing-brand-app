import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Time = bigint;
export interface Discount {
    id: string;
    active: boolean;
    description: string;
    percentage: bigint;
}
export interface CartItem {
    productId: string;
    quantity: bigint;
}
export interface Review {
    comment: string;
    timestamp: Time;
    rating: bigint;
    reviewer: string;
}
export interface Product {
    id: string;
    name: string;
    createdAt: Time;
    isLimitedStock: boolean;
    description: string;
    stock: bigint;
    category: Category;
    price: bigint;
    isBestSeller: boolean;
    images: Array<ExternalBlob>;
}
export enum Category {
    mens = "mens",
    unisex = "unisex",
    womens = "womens"
}
export interface backendInterface {
    addDiscount(id: string, description: string, percentage: bigint): Promise<void>;
    addProduct(id: string, name: string, description: string, price: bigint, category: Category, images: Array<ExternalBlob>, isLimitedStock: boolean, isBestSeller: boolean, stock: bigint): Promise<void>;
    addReview(productId: string, reviewer: string, rating: bigint, comment: string): Promise<void>;
    calculateTotal(cart: Array<CartItem>): Promise<bigint>;
    getActiveDiscounts(): Promise<Array<Discount>>;
    getProduct(id: string): Promise<Product>;
    getProductReviews(productId: string): Promise<Array<Review>>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getRecommendedProducts(productId: string): Promise<Array<Product>>;
}
