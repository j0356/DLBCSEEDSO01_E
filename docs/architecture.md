```mermaid
flowchart LR
  Browser["Web Browser"]

  subgraph Container["Docker Container"]
    Port["Published Port<br/>3000"]

    subgraph Application["Node.js Web Application"]
      Express["Express Router<br/>app.js"]
      Home["Home<br/>GET /"]
      Feedback["Feedback<br/>GET and POST /feedback"]
      Search["Search<br/>GET /search"]
      FileViewer["File Viewer<br/>GET /lab/files"]
      Diagnostics["Diagnostics<br/>GET /lab/diagnostics"]
      Views["EJS Views<br/>views/"]
      Static["Static Styles<br/>public/"]
      Memory[("In-Memory Feedback")]
    end

    FileSystem[("Container Files<br/>lab-files/")]
    Shell["Container Shell<br/>ping"]
  end

  Browser -->|"HTTP requests"| Port
  Port --> Express
  Express --> Home
  Express --> Feedback
  Express --> Search
  Express --> FileViewer
  Express --> Diagnostics
  Express --> Static

  Home --> Views
  Feedback <--> Memory
  Search --> Memory
  Feedback --> Views
  Search --> Views
  FileViewer --> FileSystem
  FileSystem --> FileViewer
  FileViewer --> Views
  Diagnostics --> Shell
  Shell --> Diagnostics
  Diagnostics --> Views

  Views -->|"HTML"| Browser
  Static -->|"CSS"| Browser

  classDef user fill:#b8e0ca,stroke:#163f32,color:#18201d,stroke-width:2px;
  classDef process fill:#fffdf7,stroke:#163f32,color:#18201d;
  classDef store fill:#f4f0e6,stroke:#163f32,color:#18201d,stroke-width:2px;

  class Browser user;
  class Port,Express,Home,Feedback,Search,FileViewer,Diagnostics,Views,Static,Shell process;
  class Memory,FileSystem store;
```
