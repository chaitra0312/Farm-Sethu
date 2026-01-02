import { getProductDetails, placeOrder } from '../actions';
import { db } from "@/lib/db";
import { redirect } from 'next/navigation';
import LoadProductPage from './client_wrapper'; // We'll assume a client component for interactivity is better, but keeping it simple server side + form actions for now is tricky with dynamic UI (QR code toggle).
// Actually, let's make the whole page logic inside a client component and just fetch data here differently, 
// OR simpler: Use a client component for the form.

export default async function ProductPage(props) {
    const params = await props.params;
    const product = await getProductDetails(params.id);

    if (!product) return <div>Product not found</div>;

    return <LoadProductPage product={product} />;
}
