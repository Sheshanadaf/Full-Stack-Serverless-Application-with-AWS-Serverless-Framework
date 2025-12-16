# Full-Stack Serverless Application with AWS & Serverless Framework

## Description
Full serverless application demonstrating automation with **Serverless Framework** on AWS.  
This project uses **API Gateway, Lambda, and DynamoDB**, with all infrastructure automatically provisioned via **CloudFormation**, reducing manual setup and simplifying deployments.

Automating serverless deployments using the Serverless Framework is a game-changer!  
With the framework, we can reduce complex CloudFormation YAML from ~1000 lines to just 50 lines, as the framework generates all the underlying infrastructure code automatically.

This application demonstrates **CRUD operations** running entirely on Lambda.

---

## Prerequisites

1. **AWS Account**  
   - Create an IAM user with Administrator Access.

2. **Node.js & NPM**  
   - Install Node.js from [https://nodejs.org](https://nodejs.org).

3. **Serverless Framework**  
   ```bash
   npm install -g serverless
   ```

4. **AWS CLI**  
   - Configure AWS CLI and create a profile for the IAM user:  
   ```bash
   aws configure --profile myProfile
   ```

---

## Setup Steps (Copy & Paste Commands)

```bash
# Clone the repository
git clone https://github.com/Sheshanadaf/Full-Stack-Serverless-Application-with-AWS-Serverless-Framework.git

# Initialize Serverless Framework
serverless
# When prompted, select a Node.js template

# Open the cloned GitHub folder, copy the serverless.yml file, paste it into your newly created Serverless project, and replace the existing file when prompted.

# Package the application
serverless package

# Optional: Login to Serverless Dashboard
serverless login

# Update serverless.yml with app name and org name from the dashboard

# Deploy the application
serverless deploy --aws-profile myProfile

# Remove the deployed application (if needed)
serverless remove --aws-profile myProfile
```

---

## File Structure

| File | Description |
|------|------------|
| `api.js` | Lambda function code performing CRUD operations |
| `serverless.yml` | Infrastructure configuration and Lambda setup |
| `serverless_prev.yml` | Reference for splitting CRUD operations into multiple Lambdas |

**Notes:**  
- You can create separate Lambdas for each CRUD operation if needed.  
- This application demonstrates CRUD in a single Lambda but can be extended to multiple Lambdas.

---

## Key Benefits

- **Full automation**: No manual infrastructure setup required  
- **Minimal YAML**: Reduce 1000+ lines of CloudFormation to ~50 lines  
- **CRUD-ready**: Perform create, read, update, delete operations directly on Lambda  
- **Serverless Dashboard**: Monitor function metrics and invocations  

---

## Architecture Overview

```
+-------------+       +-----------+       +------------+
| API Gateway | --->  |  Lambda   | --->  | DynamoDB   |
+-------------+       +-----------+       +------------+
```

**Components:**  
- **API Gateway**: Handles HTTP requests  
- **Lambda**: Executes CRUD logic  
- **DynamoDB**: Stores application data  
- **Serverless Framework**: Automates deployment and CloudFormation provisioning  

---

This project demonstrates how powerful serverless architectures can be when combined with the **Serverless Framework** for AWS automation.
