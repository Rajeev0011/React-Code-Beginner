import Customer from './customer';

function MainBody() {
  return (
    <>
      <p>Welcome to your new React app!</p>
      <ul>
        <li>Component</li>
        <li>State</li>
        <li>Hook</li>
        <li>Props</li>
        <li>Routing</li>
        <li>Redux</li>
      </ul>
      <div className="mb-3">
        <h2 className="text-center">Customers</h2>
        <Customer id={1} name="Rajeev" email="rajeev@example.com" />
        <Customer id={2} name="Rahul" email="rahul@example.com" />
        <Customer id={3} name="Abhi" email="abhi@example.com" />
      </div>
    </>
  );
}

export default MainBody;
