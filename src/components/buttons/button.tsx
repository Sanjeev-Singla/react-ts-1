export default function Button(props: { clicked: () => void, children: React.ReactNode }) {
    return <button onClick={props.clicked} >{ props.children }</button>
}