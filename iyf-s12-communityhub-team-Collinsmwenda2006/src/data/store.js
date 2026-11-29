// In-memory data: it resets every time the server restarts.
const store = {
    posts: [
        {
            id: 1,
            title: 'Getting Started with Node.js',
            content: 'Node.js is a JavaScript runtime...',
            author: 'John Doe',
            createdAt: '2026-01-15T10:00:00Z',
            likes: 10
        },
        {
            id: 2,
            title: 'Express.js Fundamentals',
            content: 'Express is a web framework...',
            author: 'Jane Smith',
            createdAt: '2026-01-16T14:30:00Z',
            likes: 15
        }
    ],
    users: [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
    ],
    comments: [
        {
            id: 1,
            postId: 1,
            author: 'Jane Smith',
            text: 'Great introduction!',
            createdAt: '2026-01-15T12:00:00Z'
        }
    ],
    nextPostId: 3,
    nextUserId: 3,
    nextCommentId: 2
};

module.exports = store;
