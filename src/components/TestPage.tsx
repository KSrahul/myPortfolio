"use client";

import { createPortal } from "react-dom";


export default function TestPage() {
  const dropdown = [
    {
      name: 'rahul',
      age: '25',
      location: 'India',
      dropdownList: [{
        label: 'Option 1',
        value: 'option1',
      }]
    },
    {
      name: 'John',
      age: '30',
      location: 'USA',
      dropdownList: [{
        label: 'Option 1',
        value: 'option1',
      }]
    }, {
      name: 'Alice',
      age: '28',
      location: 'UK',
      dropdownList: [{
        label: 'Option 1',
        value: 'option1',
      }]
    }, {
      name: 'Bob',
      age: '35',
      location: 'Canada',
      dropdownList: [{
        label: 'Option 1',
        value: 'option1',
      }]
    }
  ]
  const checkName = (check: unknown) => {
    console.log(check)
  }
  return (
    <>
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

      createPortal(
      <div style={{ "backgroundColor": 'blue', "marginRight": `10px` }}>Portal</div>,
      )
    </>
  )
}
