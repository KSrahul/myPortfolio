"use client";
export default function TestPage() {
  const dropdown = [
    {
      name: 'rahul',
      age: '25',
      location: 'India',
    },
    {
      name: 'John',
      age: '30',
      location: 'USA',
    }, {
      name: 'Alice',
      age: '28',
      location: 'UK',
    }, {
      name: 'Bob',
      age: '35',
      location: 'Canada',
    }
  ]
  const checkName = (check: any) => {
    console.log(check)
  }
  return (
    <div className="container">
      <div className="section">
        <div className="flex">
          {
            dropdown.map((dataa, index) => (
              <div style={{ "backgroundColor": 'red', "marginRight": `10px` }} onClick={() => checkName(dataa)} key={index}>{dataa.name}</div>
            ))
          }
        </div>
      </div>
    </div>
  )
}
