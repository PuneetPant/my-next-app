export const getStaticProps = async () => {
  console.log("Fetching food list from API...");

  const resp = await fetch("https://api.frontendeval.com/fake/food/man");
  const data = await resp.json();

  return {
    props: {
      foodList: data,
    },
  };
};

type FoodProps = {
  foodList: string[];
};

const Foods = ({ foodList }: FoodProps) => {
  console.log("foodList:", foodList);
  return (
    <>
      <div>Foods:</div>
      {foodList.map((it, idx) => (
        <div key={idx}>{it}</div>
      ))}
    </>
  );
};
export default Foods;
