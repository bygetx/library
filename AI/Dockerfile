# Use a Python image as the base image
FROM python:3.9-slim

# Set the working directory in the container
WORKDIR /app

# Copy the entire content of the current directory to the /app directory in the container
COPY . /app

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt
RUN apt-get update && apt-get install -y libgl1 libglib2.0-0 libsm6 libxrender1 libxext6

# Expose the required port (not necessary for your code, but for general use cases)
EXPOSE 8000

# Command to run the application
ENTRYPOINT ["python", "main.py"]
