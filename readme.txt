It is required to analyze, design, implement, code, and test the following system:
The objective of the system is to design a central Medicine Donation management system. The Donor should register his personal information (National ID, Name, City, and E-mail). The donation is accepted if:
•	Medicine expiration date is at least 6 months away 
•	Medicine packaging is unopened 
•	Storage conditions were appropriate (temperature-sensitive medicines)
•	Otherwise, the system should inform the donor by mail about the reasons of the donation rejection.
If the donation is accepted it should be added to the  stock with the following information (Medicine name and dosage ,Quantity available , Expiration date , Storage requirements (refrigerated, room temp), Donation center city).
The hospital can request the Medicine quantity according to the following attributes:
•	Medicine Name
•	The location (City).
•	The patients’ status (Emergency, Routine).
The number of requests must be at least 10 requests to be handled by the system. The system aims to respond to the maximum possible number of the requests which have the least distance difference between the donation city and the hospital city and the nearest expiration date. Notice: this is for seeding the database to be able to test your proposed management system
The system must do the following functionalities:
1.	Register the Donor by his personal information.
2.	Manage the donation process either by rejection and informing the donor or by acceptance and adding the donation to the stock with the required information.
3.	Manage the hospitals requests according to the required attributes and withdraw the required medicine quantity from the stock if the request is available. 
4.	Summarize the result of responding to requests
5.	Summarize the stock status all the time
It is required to:
•	Write a simple analysis document to include functional and non-functional requirements
•	Write use cases of the system
•	Write the logical design of the system (ERD)
•	Design, and code the system
The task should be implemented using Python or NodeJS and any DBMS.
The task will be evaluated according to:
•	Time taken to finish
•	Quality 
•	Concerning essential issues of validation
•	Code organization (MVC is recommended)
•	Ability of analysis and design
•	Essential design concepts (CSS, Bootstrap, JQuery, etc.)
Note: You can use Genetic Algorithms or any other algorithm to achieve the desired attributes of the hospitals requests. 
Note: Finish as much as you can of the task. 


