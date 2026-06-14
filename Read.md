in-memory-rate-limiter
- Pros: 
    - Limits the user after it hits the rate limit

- Cons
    - State lost on restart
    - Doesn't work across multiple servers
    - Memory grows indefinitely 

03-cleanup-expired-users
    - 