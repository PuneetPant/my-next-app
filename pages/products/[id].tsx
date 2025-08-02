import { useParams } from "next/navigation";

export const getStaticPaths = () => {
  return {
    paths: [
      { params: { id: "1" } }, // Pre-rendered
      { params: { id: "2" } },
    ],
    fallback: true,
  };
};

export const getStaticProps = async ({
  params,
}: {
  params: { id: String };
}) => {
  const resp = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${params.id}`
  );
  const data = await resp.json();

  return {
    props: {
      product: data,
    },
  };
};
type Product = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const ProductIdPage = ({ product }: { product: Product }) => {
  const params = useParams();
  console.log("params: ", params);
  if (!product) {
    return <>Loading....</>;
  }
  const { id, title, body } = product;
  return (
    <>
      <div>ID :{id}</div>
      <div>Name : {title}</div>
      <div>Content : {body}</div>
    </>
  );
};

export default ProductIdPage;
