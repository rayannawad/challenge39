function BuggyComponent() {

  throw new Error(
    "Intentional rendering error!"
  );

  return (
    <div>
      This will never appear.
    </div>
  );
}


export default BuggyComponent;