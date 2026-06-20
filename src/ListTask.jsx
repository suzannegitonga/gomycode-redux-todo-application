import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from './taskSlice';
import Task from './Task';
import AddTask from './AddTask';

function ListTask() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.tasks);
  const filter = useSelector((state) => state.tasks.filter);

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') return task.isDone;
    if (filter === 'notDone') return !task.isDone;
    return true;
  });

  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Redux Todo App</h1>
      <AddTask />
      
      <div style={{ marginBottom: '12px', display: 'flex', gap: '8px' }}>
        {['all', 'notDone', 'done'].map((f) => (
          <button
            key={f}
            onClick={() => dispatch(setFilter(f))}
            style={{
              fontWeight: filter === f ? 'bold' : 'normal',
              backgroundColor: filter === f ? '#007bff' : '#f0f0f0',
              color: filter === f ? 'white' : 'black',
              border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer'
            }}
          >
            {f === 'all' ? 'All' : f === 'done' ? 'Done' : 'Not Done'}
          </button>
        ))}
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredTasks.map((task) => (
          <li key={task.id}><Task task={task} /></li>
        ))}
        {filteredTasks.length === 0 && <p style={{ color: '#888' }}>No tasks here!</p>}
      </ul>
    </div>
  );
}

export default ListTask;