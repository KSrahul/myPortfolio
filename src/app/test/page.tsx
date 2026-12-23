export default function TestPage() {
    const items = [{
        label: "Link 1",
        value: "link1"
    }, {
        label: "Link 2",
        value: "link2"
    },
    {
        label: "Link 3",
        value: "link3"
    }, {
        label: "Link 4",
        value: "link4"
    }
    ]
    return (
        <div>
            <div className="container section">
                <h1 className="text-3xl font-bold mb-4">Test Page</h1>
                <DropDown items={items} />
            </div>
        </div>
    )
}

const DropDown = ({ items }: { items: Array<{ label: string, value: unknown }> }) => {
    console.log(items)
    return (
        <div className="dropdown">
            {
                items.map((data, index) => {
                    return (
                        <div key={data.value as string}>{data.label as string}</div>
                    )
                })
            }
        </div>
    )
}