function Customer({ id, name, email }) {
  return (
    <div className="container">
      <div className="row">
        <div className="col-2">
          <img
            className="img-fluid"
            src={`https://ui.avatars.io/api/?name=${name}&background=random&size=100`}
            alt="Image"
          />
        </div>
        <div className="col-7">
          Id: {id} <br />
          Name: {name} <br />
          Email: {email} <br />
        </div>
      </div>
    </div>
  );
}

export default Customer;
