
import { useState, useEffect } from 'react';
import './App.css';

const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:8080';

function App() {
  // Study Tasks
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('studyTasks');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'Study Data Structures', completed: false },
      { id: 2, title: 'Complete Java Assignment', completed: true },
      { id: 3, title: 'Revise Mathematics', completed: false }
    ];
  });

  const [newTask, setNewTask] = useState('');

  // Study Schedule
  const [schedule, setSchedule] = useState(() => {
    const saved = localStorage.getItem('studySchedule');
    return saved ? JSON.parse(saved) : [
      { id: 1, time: '9:00 AM - 10:00 AM', subject: 'Data Structures' },
      { id: 2, time: '11:00 AM - 12:00 PM', subject: 'Java Programming' },
      { id: 3, time: '2:00 PM - 3:00 PM', subject: 'Mathematics' },
      { id: 4, time: '5:00 PM - 6:00 PM', subject: 'Revision' }
    ];
  });

  const [newSubject, setNewSubject] = useState('');
  const [newTime, setNewTime] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Daily Study Goal
  const [dailyGoal, setDailyGoal] = useState(() =>
    Number(localStorage.getItem('dailyStudyGoal')) || 4
  );

  const [studyHours, setStudyHours] = useState(() =>
    Number(localStorage.getItem('studyHours')) || 0
  );

  // Calendar and Daily Planner
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const [dailyPlans, setDailyPlans] = useState(() => {
    const saved = localStorage.getItem('dailyPlans');
    return saved ? JSON.parse(saved) : [];
  });

  const [newPlan, setNewPlan] = useState('');

  // Notes and Reminders
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('studyNotes');
    return saved ? JSON.parse(saved) : [];
  });

  const [newNote, setNewNote] = useState('');
  const [newReminder, setNewReminder] = useState('');

  // Subject Tracker
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('studySubjects');
    return saved ? JSON.parse(saved) : [];
  });

  const [newSubjectName, setNewSubjectName] = useState('');
  const [subjectHours, setSubjectHours] = useState('');

  // Dark Mode
  const [darkMode, setDarkMode] = useState(() =>
    localStorage.getItem('darkMode') === 'true'
  );

  // Login and Signup
  const [authMode, setAuthMode] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Forgot Password
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMessage, setForgotMessage] = useState('');
  const [isSendingReset, setIsSendingReset] = useState(false);

  // Reset Password
  const [isResetPage, setIsResetPage] = useState(
    window.location.pathname === '/reset-password'
  );

  const [resetToken, setResetToken] = useState(
    new URLSearchParams(window.location.search).get('token') || ''
  );

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Save data in localStorage
  useEffect(() => {
    localStorage.setItem('studyTasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('studySchedule', JSON.stringify(schedule));
  }, [schedule]);

  useEffect(() => {
    localStorage.setItem('dailyStudyGoal', dailyGoal);
  }, [dailyGoal]);

  useEffect(() => {
    localStorage.setItem('studyHours', studyHours);
  }, [studyHours]);

  useEffect(() => {
    localStorage.setItem('dailyPlans', JSON.stringify(dailyPlans));
  }, [dailyPlans]);

  useEffect(() => {
    localStorage.setItem('studyNotes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('studySubjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    document.body.classList.toggle('dark-mode', darkMode);
  }, [darkMode]);

  // Add Task
  function addTask() {
    if (!newTask.trim()) {
      alert('Please enter a task!');
      return;
    }

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: newTask.trim(),
        completed: false
      }
    ]);

    setNewTask('');
  }

  // Complete or Uncomplete Task
  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  }

  // Delete Task
  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  // Add Schedule
  function addSchedule() {
    if (!newSubject.trim() || !newTime.trim()) {
      alert('Please enter both subject and time!');
      return;
    }

    setSchedule([
      ...schedule,
      {
        id: Date.now(),
        time: newTime.trim(),
        subject: newSubject.trim()
      }
    ]);

    setNewSubject('');
    setNewTime('');
  }

  // Edit Schedule
  function editSchedule(item) {
    setEditingId(item.id);
    setNewSubject(item.subject);
    setNewTime(item.time);
  }

  // Update Schedule
  function updateSchedule() {
    if (!newSubject.trim() || !newTime.trim()) {
      alert('Please enter both subject and time!');
      return;
    }

    setSchedule(schedule.map(item =>
      item.id === editingId
        ? {
            ...item,
            subject: newSubject.trim(),
            time: newTime.trim()
          }
        : item
    ));

    setEditingId(null);
    setNewSubject('');
    setNewTime('');
  }

  // Delete Schedule
  function deleteSchedule(id) {
    setSchedule(schedule.filter(item => item.id !== id));

    if (editingId === id) {
      setEditingId(null);
      setNewSubject('');
      setNewTime('');
    }
  }

  // Add Daily Plan
  function addDailyPlan() {
    if (!newPlan.trim()) {
      alert('Please enter a study plan!');
      return;
    }

    setDailyPlans([
      ...dailyPlans,
      {
        id: Date.now(),
        date: selectedDate,
        title: newPlan.trim()
      }
    ]);

    setNewPlan('');
  }

  // Delete Daily Plan
  function deleteDailyPlan(id) {
    setDailyPlans(dailyPlans.filter(plan => plan.id !== id));
  }

  // Add Note
  function addNote() {
    if (!newNote.trim()) {
      alert('Please enter a note!');
      return;
    }

    setNotes([
      ...notes,
      {
        id: Date.now(),
        text: newNote.trim(),
        reminder: newReminder
      }
    ]);

    setNewNote('');
    setNewReminder('');
  }

  // Delete Note
  function deleteNote(id) {
    setNotes(notes.filter(note => note.id !== id));
  }

  // Add Subject
  function addSubject() {
    if (!newSubjectName.trim() || subjectHours === '') {
      alert('Please enter the subject name and study hours!');
      return;
    }

    if (Number(subjectHours) < 0) {
      alert('Study hours cannot be negative!');
      return;
    }

    setSubjects([
      ...subjects,
      {
        id: Date.now(),
        name: newSubjectName.trim(),
        hours: Number(subjectHours)
      }
    ]);

    setNewSubjectName('');
    setSubjectHours('');
  }

  // Delete Subject
  function deleteSubject(id) {
    setSubjects(subjects.filter(subject => subject.id !== id));
  }

  // Forgot Password
  async function handleForgotPassword() {
    if (!forgotEmail.trim()) {
      alert('Please enter your registered email address.');
      return;
    }

    setIsSendingReset(true);
    setForgotMessage('');

    try {
      const response = await fetch(
        `${API_URL}/api/auth/forgot-password`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: forgotEmail.trim()
          })
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || 'Unable to send password reset email.'
        );
      }

      setForgotMessage(
        result.message ||
        'If this email is registered, a password reset link will be sent.'
      );
    } catch (error) {
      console.error('Forgot password error:', error);
      setForgotMessage(
        error.message || 'Unable to send reset email. Please try again.'
      );
    } finally {
      setIsSendingReset(false);
    }
  }

  // Reset Password
  async function handlePasswordReset() {
    if (!newPassword || !confirmPassword) {
      alert('Please fill in both password fields.');
      return;
    }

    if (newPassword.length < 8) {
      alert('Password must be at least 8 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    if (!resetToken) {
      alert('Invalid or missing reset link.');
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/auth/reset-password`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            token: resetToken,
            newPassword: newPassword
          })
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        alert(result.message || 'Password reset failed.');
        return;
      }

      alert('Password reset successfully! Please log in.');

      window.history.replaceState({}, '', '/');

      setIsResetPage(false);
      setResetToken('');
      setNewPassword('');
      setConfirmPassword('');
      setAuthMode('login');
    } catch (error) {
      console.error('Password reset error:', error);
      alert('Cannot connect to the server. Please try again.');
    }
  }

  // Login and Signup
  async function handleAuthSubmit(event) {
    event.preventDefault();

    if (
      (authMode === 'signup' && !userName.trim()) ||
      !email.trim() ||
      !password.trim()
    ) {
      alert('Please fill in all required fields!');
      return;
    }

    if (!email.includes('@')) {
      alert('Please enter a valid email address!');
      return;
    }

    if (password.length < 8) {
      alert('Password must be at least 8 characters!');
      return;
    }

    try {
      const endpoint =
        authMode === 'signup'
          ? `${API_URL}/api/auth/register`
          : `${API_URL}/api/auth/login`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(
          authMode === 'signup'
            ? {
                name: userName.trim(),
                email: email.trim(),
                password
              }
            : {
                email: email.trim(),
                password
              }
        )
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        alert(result.message || 'Something went wrong.');
        return;
      }

      if (authMode === 'signup') {
        alert('Account created successfully! Please log in.');
        setAuthMode('login');
        setPassword('');
      } else {
        setUserName(result.name || email.split('@')[0]);
        setIsLoggedIn(true);
        setPassword('');
        alert('Login successful!');
      }
    } catch (error) {
      console.error('Authentication error:', error);
      alert('Cannot connect to the server. Please try again.');
    }
  }

  // Dashboard Calculations
  const completedCount = tasks.filter(task => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  const progress = tasks.length === 0
    ? 0
    : Math.round((completedCount / tasks.length) * 100);

  const maxSubjectHours = subjects.length > 0
    ? Math.max(...subjects.map(subject => subject.hours), 1)
    : 1;

  // Reset Password Page
  if (isResetPage) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h1>Student Study Planner</h1>
          <h2>Reset Password</h2>

          <input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button onClick={handlePasswordReset}>
            Reset Password
          </button>
        </div>
      </div>
    );
  }

  // Login and Signup Page
  if (!isLoggedIn) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h1>Student Study Planner</h1>

          {forgotMode ? (
            <>
              <h2>Forgot Password</h2>

              <p>Enter your registered email address.</p>

              <input
                type="email"
                placeholder="Enter your email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
              />

              <button
                onClick={handleForgotPassword}
                disabled={isSendingReset}
              >
                {isSendingReset ? 'Sending...' : 'Send Reset Link'}
              </button>

              {forgotMessage && (
                <p>{forgotMessage}</p>
              )}

              <p
                className="forgot-password"
                onClick={() => {
                  setForgotMode(false);
                  setForgotMessage('');
                }}
              >
                Back to Login
              </p>
            </>
          ) : (
            <>
              <h2>
                {authMode === 'login' ? 'Login' : 'Sign Up'}
              </h2>

              <form onSubmit={handleAuthSubmit}>
                {authMode === 'signup' && (
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                  />
                )}

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide Password' : 'Show Password'}
                </button>

                <button type="submit">
                  {authMode === 'login' ? 'Login' : 'Sign Up'}
                </button>
              </form>

              {authMode === 'login' && (
                <p
                  className="forgot-password"
                  onClick={() => {
                    setForgotEmail(email);
                    setForgotMode(true);
                    setForgotMessage('');
                  }}
                >
                  Forgot Password?
                </p>
              )}

              <p>
                {authMode === 'login'
                  ? "Don't have an account?"
                  : 'Already have an account?'}
                {' '}
                <span
                  className="forgot-password"
                  onClick={() => {
                    setAuthMode(
                      authMode === 'login' ? 'signup' : 'login'
                    );
                    setPassword('');
                  }}
                >
                  {authMode === 'login' ? 'Sign Up' : 'Login'}
                </span>
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  // Main Dashboard
  return (
    <div className="app-container">

      <header className="dashboard-header">
        <h1>Student Productivity Dashboard</h1>

        <p>Welcome, {userName}!</p>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>

        <button
          onClick={() => {
            setIsLoggedIn(false);
            setPassword('');
          }}
        >
          Logout
        </button>
      </header>

      <main>

        {/* Dashboard Overview */}
        <section className="dashboard-overview">
          <h2>Dashboard Overview</h2>

          <p>
            {completedCount} out of {tasks.length} tasks completed
          </p>
        </section>

        {/* Daily Study Goals */}
        <section className="goal-section">
          <h2>Daily Study Goals</h2>

          <div className="goal-input">
            <label>Set Your Daily Goal (Hours)</label>

            <input
              type="number"
              min="1"
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
            />
          </div>

          <div className="goal-input">
            <label>Study Hours Completed Today</label>

            <input
              type="number"
              min="0"
              value={studyHours}
              onChange={(e) => setStudyHours(Number(e.target.value))}
            />
          </div>

          <p>
            You have completed {studyHours} out of {dailyGoal} hours.
          </p>

          <div className="goal-progress">
            <div
              className="goal-progress-fill"
              style={{
                width: `${
                  dailyGoal > 0
                    ? Math.min((studyHours / dailyGoal) * 100, 100)
                    : 0
                }%`
              }}
            ></div>
          </div>

          <h3>
            {dailyGoal > 0
              ? Math.round((studyHours / dailyGoal) * 100)
              : 0}% Goal Completed
          </h3>
        </section>

        {/* My Tasks */}
        <section className="tasks" id="tasks">
          <h2>My Study Tasks</h2>

          <div className="add-task">
            <input
              type="text"
              placeholder="Enter a new study task"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
            />

            <button onClick={addTask}>Add Task</button>
          </div>

          <div className="task-list">
            {tasks.map(task => (
              <div className="task-item" key={task.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />

                  <span
                    style={{
                      textDecoration: task.completed
                        ? 'line-through'
                        : 'none'
                    }}
                  >
                    {task.title}
                  </span>
                </label>

                <button onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>

          {tasks.length === 0 && (
            <p>No tasks added yet.</p>
          )}
        </section>

        {/* Calendar and Daily Planner */}
        <section className="calendar-section">
          <h2>Calendar & Daily Planner</h2>

          <div className="calendar-input">
            <label>Select Date</label>

            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <div className="calendar-input">
            <input
              type="text"
              placeholder="Enter your study plan"
              value={newPlan}
              onChange={(e) => setNewPlan(e.target.value)}
            />

            <button onClick={addDailyPlan}>
              Add Daily Plan
            </button>
          </div>

          <h3>Plans for {selectedDate}</h3>

          {dailyPlans
            .filter(plan => plan.date === selectedDate)
            .map(plan => (
              <div className="calendar-item" key={plan.id}>
                <span>{plan.title}</span>

                <button onClick={() => deleteDailyPlan(plan.id)}>
                  Delete
                </button>
              </div>
            ))}

          {dailyPlans.filter(
            plan => plan.date === selectedDate
          ).length === 0 && (
            <p>No plans added for this date.</p>
          )}
        </section>

        {/* Notes and Quick Reminders */}
        <section className="notes-section">
          <h2>Notes & Quick Reminders</h2>

          <input
            type="text"
            placeholder="Write your study note..."
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter reminder (e.g. Revise Java at 6 PM)"
            value={newReminder}
            onChange={(e) => setNewReminder(e.target.value)}
          />

          <button onClick={addNote}>Add Note</button>

          <div className="notes-list">
            {notes.map(note => (
              <div className="note-item" key={note.id}>
                <p>{note.text}</p>

                {note.reminder && (
                  <p>Reminder: {note.reminder}</p>
                )}

                <button onClick={() => deleteNote(note.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>

          {notes.length === 0 && (
            <p>No notes added yet.</p>
          )}
        </section>

        {/* Subject-wise Study Tracker */}
        <section className="subject-section">
          <h2>Subject-wise Study Tracker</h2>

          <input
            type="text"
            placeholder="Enter subject name"
            value={newSubjectName}
            onChange={(e) => setNewSubjectName(e.target.value)}
          />

          <input
            type="number"
            min="0"
            step="0.5"
            placeholder="Enter study hours"
            value={subjectHours}
            onChange={(e) => setSubjectHours(e.target.value)}
          />

          <button onClick={addSubject}>Add Subject</button>

          <div className="subject-list">
            {subjects.map(subject => (
              <div className="subject-item" key={subject.id}>
                <strong>{subject.name}</strong>

                <span>{subject.hours} study hours</span>

                <button onClick={() => deleteSubject(subject.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>

          {subjects.length === 0 && (
            <p>No subjects added yet.</p>
          )}
        </section>

        {/* Study Analytics Dashboard */}
        <section className="analytics-section">
          <h2>Study Analytics Dashboard</h2>

          <h3>Task Completion</h3>

          <div className="analytics-info">
            <span>Completed: {completedCount}</span>
            <span>Pending: {pendingCount}</span>
          </div>

          <div className="analytics-bar">
            <div
              className="analytics-completed"
              style={{
                width: `${
                  tasks.length > 0
                    ? (completedCount / tasks.length) * 100
                    : 0
                }%`
              }}
            ></div>
          </div>

          <p>Overall Completion: {progress}%</p>

          <h3>Study Hours by Subject</h3>

          {subjects.map(subject => (
            <div className="analytics-subject" key={subject.id}>
              <div className="analytics-info">
                <strong>{subject.name}</strong>
                <span>{subject.hours} hours</span>
              </div>

              <div className="analytics-bar">
                <div
                  className="analytics-subject-fill"
                  style={{
                    width: `${
                      (subject.hours / maxSubjectHours) * 100
                    }%`
                  }}
                ></div>
              </div>
            </div>
          ))}

          {subjects.length === 0 && (
            <p>Add subjects to see your study analytics.</p>
          )}
        </section>

        {/* Today's Study Schedule */}
        <section className="schedule" id="schedule">
          <h2>Today's Study Schedule</h2>

          <div className="add-task">
            <input
              type="text"
              placeholder="Enter subject name"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
            />

            <input
              type="text"
              placeholder="Enter study timing"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
            />

            <button
              onClick={
                editingId !== null ? updateSchedule : addSchedule
              }
            >
              {editingId !== null
                ? 'Update Schedule'
                : 'Add Schedule'}
            </button>

            {editingId !== null && (
              <button
                onClick={() => {
                  setEditingId(null);
                  setNewSubject('');
                  setNewTime('');
                }}
              >
                Cancel Edit
              </button>
            )}
          </div>

          {schedule.map(item => (
            <div className="schedule-item" key={item.id}>
              <span>{item.time}</span>

              <strong>{item.subject}</strong>

              <div>
                <button onClick={() => editSchedule(item)}>
                  Edit
                </button>

                <button onClick={() => deleteSchedule(item.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}

          {schedule.length === 0 && (
            <p>No study schedule added yet.</p>
          )}
        </section>

      </main>
    </div>
  );
}

export default App;
