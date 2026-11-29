// True when value is text with at least `min` characters (ignoring outer spaces).
const hasText = (value, min = 1) => typeof value === 'string' && value.trim().length >= min;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Builds a middleware from a function that returns a list of error messages.
const validate = (getErrors) => (req, res, next) => {
    // req.body is undefined when no body was sent
    req.body = req.body || {};
    const errors = getErrors(req.body);

    if (errors.length > 0) return res.status(400).json({ errors });
    next();
};

const validatePost = validate(({ title, content, author }) => {
    const errors = [];
    if (!hasText(title, 3)) errors.push('Title must be at least 3 characters');
    if (!hasText(content, 10)) errors.push('Content must be at least 10 characters');
    if (!hasText(author)) errors.push('Author is required');
    return errors;
});

// For updates, each field is optional but must be valid if sent.
const validatePostUpdate = validate(({ title, content }) => {
    const errors = [];
    if (title === undefined && content === undefined) errors.push('Send a title or content to update');
    if (title !== undefined && !hasText(title, 3)) errors.push('Title must be at least 3 characters');
    if (content !== undefined && !hasText(content, 10)) errors.push('Content must be at least 10 characters');
    return errors;
});

const validateUser = validate(({ name, email }) => {
    const errors = [];
    if (!hasText(name, 2)) errors.push('Name must be at least 2 characters');
    if (!hasText(email) || !EMAIL_PATTERN.test(email.trim())) errors.push('A valid email is required');
    return errors;
});

const validateComment = validate(({ author, text }) => {
    const errors = [];
    if (!hasText(author)) errors.push('Author is required');
    if (!hasText(text)) errors.push('Comment text is required');
    return errors;
});

module.exports = { validatePost, validatePostUpdate, validateUser, validateComment };
