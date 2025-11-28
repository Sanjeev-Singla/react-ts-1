import Button from "./components/buttons/button";
import {data} from "./data";
import type { dataType } from "./types/data";
import List from "./components/lists/list";
import { useState, useRef } from "react";

export default function App() {

  const [items, setItems] = useState<dataType[]>(data);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editableItemId, setEditableItemId] = useState<number | null>(null);
  const titleRef = useRef<HTMLInputElement | null>(null);

  const addItem = (): void => {
    if (titleRef.current) {
      setItems([...items, { id: items.length + 1, title: titleRef.current.value  }]);
      titleRef.current.value = "";
    }
  }

  const deleteItem = (id: string | number): void  => {
    const filteredItems: dataType[] = items.filter(item => item.id !== id);
    setItems(filteredItems);
  }

  const editItem = (id: string | number): void => {
    const itemDetails: dataType | undefined = items.find(item => item.id === id);
    if (itemDetails && titleRef.current) {
      titleRef.current.value = itemDetails.title;
      setEditableItemId(Number(id));
      setIsEditing(true);
    }
  }

  const updateItem = (): void => {
    if (titleRef.current && editableItemId !== null) {
      const updatedItems: dataType[] = items.map(item => {
        if (item.id === editableItemId) {
          return { ...item, title: titleRef.current!.value };
        }
        return item;
      });
      setItems(updatedItems);
      setIsEditing(false);
      setEditableItemId(null);
      titleRef.current.value = "";
    }
  }

  return (
    <>
      <input ref={titleRef} type="text" placeholder="Enter text here" />
      <Button clicked={isEditing ? updateItem : addItem}>{isEditing ? "Update" : "Add New"}</Button>
      {
        items.map((item: dataType) => (
          <List key={item.id} item={item} editItem={editItem} deleteItem={deleteItem} />
        ))
      }
    </>
  )

}