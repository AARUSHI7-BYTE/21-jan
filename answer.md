Why is db.json not suitable as a database for real projects?

.A db.json file is not suitable for real projects because it is slow, not scalable, and unreliable. Since the entire file must be read and rewritten for every operation, performance becomes very poor as data grows. It cannot handle multiple users updating data at the same time, leading to data corruption. File-based storage also has no security and no backup, it highly unreliable for real-world applications.

2. What are the ideal characteristics of a database system (apart from just storage)?

.An ideal database system should provide much more than just data storage. It should offer high performance so data can be read and written quickly, even as the dataset grows. It must support, allowing multiple users to access and update data at the same time without conflicts. A good database ensures reliability, meaning data remains safe even during crashes or failures. It maintains data integrity through validation, constraints, and consistent rules. It should also be scalable, capable of handling increasing data and traffic without slowing down. Finally, it must provide fault tolerance, ensuring the system keeps working and recovers automatically even if hardware or software problems occur.

3. How many types of databases are there? What are their use cases or applications?

.There are mainly two types of databases: Relational and Non-relational (NoSQL).
Relational databases (RDBMS) store data in tables with rows and columns using structured schemas. They are ideal for applications that need complex queries, transactions, and strong data consistency. Use cases: banking systems, e-commerce orders, inventory management, ERP systems.
Non-relational (NoSQL) databases store data in flexible formats like documents, key-value pairs, graphs, or wide-column stores. They are ideal for applications needing high scalability, fast reads/writes, and handling unstructured or semi-structured data. Use cases: social media apps, real-time analytics, recommendation engines, IoT data, and content management systems.

