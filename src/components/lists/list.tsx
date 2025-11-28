import type { dataType } from "../../types/data";
import Button from "../buttons/button";

export default function List(props: { 
    item: dataType,
    deleteItem: (id: string | number) => void,
    editItem: (id: string | number) => void
}) {
    
    return (
        <span>
            <p>{props.item.title}</p>
            <Button clicked={() => props.deleteItem(props.item.id)}>X</Button>
            <Button clicked={() => props.editItem(props.item.id)}>Edit</Button>
        </span>
    );
}