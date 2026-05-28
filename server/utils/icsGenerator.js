const ics = require('ics');

const generateICS = (task, application) => {
  const event = {
    start: [task.dueAt.getFullYear(), task.dueAt.getMonth() + 1, task.dueAt.getDate(), task.dueAt.getHours(), task.dueAt.getMinutes()],
    duration: { hours: 1 },
    title: `Job Tracker: ${task.title}`,
    description: `Task for ${application.roleTitle} at ${application.companyName || application.companyId?.name}`,
    location: '',
    status: 'CONFIRMED',
    busyStatus: 'BUSY',
    organizer: { name: 'Job Tracker', email: 'noreply@jobtracker.com' },
  };

  const { error, value } = ics.createEvent(event);

  if (error) {
    console.error('ICS Generation Error:', error);
    return null;
  }

  return value;
};

module.exports = { generateICS };
