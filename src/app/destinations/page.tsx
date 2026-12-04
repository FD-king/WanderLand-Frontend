const AllDestinationPage = async () => {
  const res = await fetch("http://localhost:6969/destinations");
  const data = await res.json();
  console.log(data);
  return (
    <div>
      {data.map((destination: { _id: string; name: string }) => (
        <div key={destination._id}>{destination.name}</div>
      ))}
    </div>
  );
};

export default AllDestinationPage;
