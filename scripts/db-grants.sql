-- Grant mood user permission to create databases (needed for Prisma shadow DB)
GRANT CREATE, ALTER, DROP, REFERENCES ON *.* TO 'mood'@'%';
FLUSH PRIVILEGES;
