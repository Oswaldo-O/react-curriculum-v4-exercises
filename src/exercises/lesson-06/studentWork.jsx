import { useEffect, useState } from 'react';
import filterTask from './utils/FilterTask';
import { useTasks } from './hooks/UseTasks';
import { UserProfile } from './Components/UserProfile';
import { FilterButton } from './Components/FilterButton';
import { TaskItem } from './Components/TaskItem';

export default function StudentWork() {
  const { tasks, loading } = useTasks();
  const [filter, setFilter] = useState('all');

  // #2: Filtering logic inside component
  let visibleTasks = filterTask(tasks, filter);

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  return (
    <div>
      {/* #3: Hardcoded UI, not reusable */}

      <UserProfile name="Students" />

      {/* #4: Repeated button JSX */}
      <FilterButton filter={filter} setFilter={setFilter} />

      {/* #5: Inline list rendering */}
      <ul>
        {visibleTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}
