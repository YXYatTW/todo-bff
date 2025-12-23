
## Description


## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

### Docker
To run the application using Docker, follow these steps:
1. Build the Docker image:
   ```bash
   docker build -t todo-bff .
   ```

2. Run the Docker container:
   ```bash
    docker run -p 3002:3002 todo-bff
    ```
   
