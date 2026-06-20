import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from './taskSlice';

function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.description);

  const handleSave = () => {
    if (editText.trim()) {
      dispatch(editTask({ id: task.id, newDescription: editText.trim() }));
      setIsEditing(false);
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', borderBottom: '1px solid #eee' }}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />
      {isEditing ? (
        <>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <button onClick={handleSave}>💾</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: task.isDone ? 'line-through' : 'none', flex: 1 }}>
            {task.description}
          </span>
          <button onClick={() => setIsEditing(true)}>✏️</button>
        </>
      )}
    </div>
  );
}

export default Task;