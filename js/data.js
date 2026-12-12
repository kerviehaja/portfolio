/* =========================================================================
   CS 412 – Operating Systems Portfolio · CONTENT FILE
   -------------------------------------------------------------------------
   Everything the site displays lives here, so you can edit content without
   touching the layout.

   IMPORTANT – two kinds of text are kept apart on purpose:
     • `submission`  = Kervie's ORIGINAL submitted answers, copied from the
                       PDFs in Google Drive (folder "KERVIE HAJA"). Only line
                       breaks / list numbering lost in the PDF were restored.
                       Do not rewrite these.
     • `note`        = short portfolio notes written for this website
                       (Challenge / Approach / Outcome). These are labelled
                       on the page as notes, not as the original answers.
   ========================================================================= */

const DRIVE = id => `https://drive.google.com/file/d/${id}/view`;

/* Set to true after copying the original PDFs into assets/documents/
   (file names listed in `local` below). Links will then open the local copy. */
const USE_LOCAL_DOCS = true;

const STUDENT = {
  name: 'Kervie H. Haja',
  program: 'Bachelor of Science in Computer Science (BSCS)',
  section: 'BSCS 4-1',
  course: 'CS 412 – Operating Systems'
};

/* Social media links: desktop header (right end) and phone/tablet footer.
   EDIT: replace the Facebook and Instagram addresses with your own profile URLs. */
const SOCIAL = [
  { name: 'Facebook',  icon: 'bi-facebook',  url: 'https://www.facebook.com/' },    // EDIT: your Facebook profile
  { name: 'GitHub',    icon: 'bi-github',    url: 'https://github.com/kerviehaja' },
  { name: 'Instagram', icon: 'bi-instagram', url: 'https://www.instagram.com/' }    // EDIT: your Instagram profile
];

const MODULES = [
  {
    n: 1, id: 'm1', icon: 'bi-cpu', title: 'Operating Systems',
    intro: 'Where the course starts: how operating systems came to exist, how computer hardware changed across generations, and what the CPU actually does when it runs an instruction.',
    topics: ['History and development of operating systems', 'The first OS for the Intel 8080 (Gary Kildall)', 'Computer generations: vacuum tubes to personal computers', 'Control Unit (CU) and Arithmetic Logic Unit (ALU)', 'CPU resource problems and how the OS manages them', 'The instruction cycle'],
    insight: 'Writing the history out made the CPU stop feeling like a black box. When a question asked for six generations and the module covered four, I kept to the four and said so.',
    gained: 'Explained why operating systems were developed, traced the computer generations covered in the module, and described the CU/ALU split and the fetch–decode–execute cycle.',
    steps: { label: 'Instruction cycle, as described in Progress Assessment 2', items: ['Fetch', 'Decode', 'Execute', 'Store / continue'] }
  },
  {
    n: 2, id: 'm2', icon: 'bi-hdd-rack', title: 'Server Overview',
    intro: 'What servers do for an organization and the hardware that makes them expandable: server roles, expansion and memory slots, external storage interfaces and drives.',
    topics: ['Server roles: file, print, web, remote access, application, email', 'Expansion slots (ISA, EISA, AGP, AMR, CNR, PCI, PCI Express)', 'Colour-coded memory slots and dual-channel memory', 'eSATA and its disadvantages', 'HDD vs SSD and storage capacities'],
    insight: 'The server roles taught me to look at both sides: every service a server centralises is also something that stops when that server goes down.',
    gained: 'Weighed the advantages and disadvantages of six server roles and explained why expansion slots, memory slot layout and storage choices matter in a server.'
  },
  {
    n: 3, id: 'm3', icon: 'bi-motherboard', title: 'System Installation',
    intro: 'Planning and carrying out a server installation: picking hardware for the workload, choosing a server operating system, and the steps from assembly to monitoring.',
    topics: ['Hardware selection: CPU, RAM, storage, network, redundancy, scalability', 'Server OS options: Ubuntu Server, CentOS, Debian, Windows Server', 'Installation media and BIOS/UEFI boot settings', 'Drivers, updates and post-install configuration', 'Testing, monitoring and security'],
    insight: 'Putting the installation steps in order showed me that a reliable server is mostly decided in planning, long before the operating system is installed.',
    gained: 'Laid out the criteria for choosing server hardware and an operating system, and described the installation process end to end.',
    steps: { label: 'Server installation process, as described in Progress Assessment 3', items: ['Assemble & test hardware', 'Prepare install media, set BIOS/UEFI', 'Install the OS', 'Drivers & updates', 'Configure for its purpose', 'Test, monitor, secure'] }
  },
  {
    n: 4, id: 'm4', icon: 'bi-diagram-3', title: 'Network Protocols and Services A',
    intro: 'The transport layer, with TCP at the centre: how it guarantees delivery and order, how it differs from UDP, and how a connection is set up.',
    topics: ['TCP as a reliable, connection-oriented protocol', 'Acknowledgments, timeouts and retransmission', 'TCP vs UDP and where each fits', 'The TCP three-way handshake'],
    insight: 'The handshake and the ACK/retransmit loop finally explained to me why a download arrives complete, and why a video call would rather skip a packet than wait for it.',
    gained: 'Explained how TCP achieves reliable, ordered delivery, compared it with UDP for streaming, gaming and VoIP, and walked through the three-way handshake.',
    steps: { label: 'TCP three-way handshake, as described in Progress Assessment 4', items: ['Client → SYN', 'Server → SYN-ACK', 'Client → ACK', 'Connection established'] }
  },
  {
    n: 5, id: 'm5', icon: 'bi-globe2', title: 'Network Protocols and Services B',
    intro: 'Two services every network depends on: DNS, which turns names into addresses, and DHCP, which hands out addresses automatically.',
    topics: ['DNS as a distributed database', 'Recursive resolvers and authoritative servers', 'Iterative querying: root → TLD → authoritative', 'DHCP leasing, pools, exclusions and reservations', 'Securing DHCP'],
    insight: 'DNS and DHCP are the services I never noticed until this module. Now I can follow a name all the way to an address, and an address all the way back to its lease.',
    gained: 'Described the DNS resolution chain and caching, and explained DHCP leasing, server configuration and the security risks of unauthorized DHCP.',
    steps: { label: 'DNS resolution path, as described in Progress Assessment 1', items: ['Device asks recursive resolver', 'Root server', 'TLD server', 'Authoritative server', 'IP returned & cached'] }
  }
];

/* -------------------------------------------------------------------------
   Progress assessments (grouped by source PDF = one "module output")
   ------------------------------------------------------------------------- */
const OUTPUTS = [
  /* ============================ MODULE 1 ============================ */
  {
    id: 'm1-pa1', module: 1, type: 'assessment',
    title: 'Evolution of Operating System', label: 'Progress Assessment 1',
    file: { drive: DRIVE('17ag5f7ZzTKac1L5KiSMDCJFG1okmDGXG'), local: 'assets/documents/Module-1-Haja.pdf', name: 'Module 1, Haja.pdf' },
    summary: 'How operating systems developed, how the first microcomputer OS came about, and the generations of computers.',
    note: {
      challenge: 'Explain how operating systems were developed and how the first one was created, and discuss the generations of computers with examples.',
      approach: 'Answered from the module material. The question asked for six generations, but the module only covers four, so the answer covers those four and says so in a note rather than adding unsupported ones.',
      outcome: 'An account of the move from manual machine control to OS-managed hardware, the Intel 8080 / Gary Kildall story, and four generations with examples (ENIAC, Colossus, IBM 7094, IBM 1401, Intel 8080).'
    },
    submission: [
      { q: '1. Discuss how were operating systems developed?', a: [
        'Operating systems developed as computers became more advanced and more difficult to operate manually. In the early days of computers, programmers had to control the machines directly using machine language or by connecting and changing electrical circuits. There was no operating system like the ones we use today.',
        "As computers improved, operating systems were developed to make it easier to manage the computer's hardware and resources. They also helped programs use the CPU, memory, storage, and other devices in a more organized way. Over time, operating systems became more useful as computers changed from large mainframe computers to personal computers."
      ]},
      { q: '2. How was the first OS created?', a: [
        'The first operating systems were developed because operating computers manually was difficult and time-consuming. Early computers did not have modern operating systems, so programmers had to directly control the machine.',
        'As computers became more powerful, there was a need for a program that could manage the computer and make it easier to run other programs. One important development mentioned in the module happened when Intel released the 8080 microprocessor in 1974. Intel wanted an operating system for the 8080, so they asked Gary Kildall to write one. Kildall and a friend also developed a controller that connected an 8-inch floppy disk to the 8080, helping produce the first microcomputer with a disk.'
      ]},
      { q: '3. Discuss the 6 generations of computers. Give examples of each generation.', a: [
        'The module mainly discusses four generations of computers, not six. These generations show how computers developed over time.',
        '<strong>First Generation (1945–1955) – Vacuum Tubes.</strong> The first generation used vacuum tubes. These computers were very large, expensive, and difficult to operate. Examples mentioned in the module include the ENIAC, Colossus, Mark I, and Atanasoff-Berry Computer.',
        '<strong>Second Generation (1955–1965) – Transistors and Batch Systems.</strong> The second generation used transistors instead of vacuum tubes. Computers became more reliable and could already be sold to customers. These computers were mainly large mainframes used by companies, government agencies, and universities.',
        '<strong>Third Generation (1965–1980) – Integrated Circuits and Multiprogramming.</strong> The third generation introduced integrated circuits (ICs). Computers became more advanced and were able to handle more programs and tasks. Examples mentioned in the module include the IBM 7094 for scientific work and the IBM 1401 for commercial purposes.',
        '<strong>Fourth Generation (1980–Present) – Personal Computers.</strong> The fourth generation started with the development of LSI circuits, which allowed thousands of transistors to be placed on a small chip. This helped lead to the development of personal computers. The Intel 8080 is one example of an important processor mentioned in the module.',
        '<em>Note: The module only discusses four generations in its discussion. It does not provide specific information or examples for a fifth and sixth generation, so I did not add them here.</em>'
      ]}
    ]
  },
  {
    id: 'm1-pa2', module: 1, type: 'assessment',
    title: 'Introduction to Operating System', label: 'Progress Assessment 2',
    file: { drive: DRIVE('17ag5f7ZzTKac1L5KiSMDCJFG1okmDGXG'), local: 'assets/documents/Module-1-Haja.pdf', name: 'Module 1, Haja.pdf' },
    summary: 'The roles of the CU and ALU, problems the CPU faces, and the steps of the instruction cycle.',
    note: {
      challenge: 'Explain the CU and ALU, the problems a CPU faces and how they are addressed, and the steps involved in carrying out an instruction.',
      approach: 'Separated control (CU) from computation (ALU), linked CPU contention to the OS’s role as resource manager, and summarised the instruction cycle as a sequence.',
      outcome: 'A plain-language explanation ending in the cycle Fetch → Decode → Execute → Store/Continue.'
    },
    submission: [
      { q: '1. Explain the functions of the CU and ALU in the CPU of a computer.', a: [
        'The Control Unit (CU) controls and manages the activities of the CPU. It tells the other parts of the computer what to do and in what order. It helps fetch instructions from memory and makes sure that the instructions are properly carried out.',
        'The Arithmetic Logic Unit (ALU) is responsible for performing arithmetic and logical operations. It can perform calculations such as addition and subtraction and can also make logical comparisons.',
        'In simple terms, the CU controls the operations, while the ALU performs calculations and logical operations.'
      ]},
      { q: '2. Are there any problems that the CPU faces? Have any measures been taken to make it more efficient?', a: [
        'Yes, the CPU can face problems when many programs or devices need to use it at the same time. Since the CPU is a limited resource, it needs to be properly managed so that different programs can use it without causing problems.',
        'The operating system helps solve this problem by managing the CPU and other computer resources. It can allow different programs to take turns using the CPU. This makes the computer work in a more organized way.',
        'Computer hardware has also improved over time. Newer processors and computer architectures allow computers to perform tasks faster and more efficiently.'
      ]},
      { q: '3. What are the steps involved in following a particular instruction given by the CPU?', a: [
        'When the CPU follows an instruction, it generally goes through several steps. First, the instruction is fetched from memory. The CPU then decodes the instruction to understand what needs to be done. After that, the required operation is executed. If necessary, the CPU may access memory or another device to get the required data. Finally, the result of the operation is stored or used for the next instruction.',
        'In simple terms, the process can be understood as:',
        '<strong>Fetch → Decode → Execute → Store/Continue</strong>',
        'These steps are repeated as the CPU processes the instructions of a program.'
      ]}
    ]
  },

  /* ============================ MODULE 2 ============================ */
  {
    id: 'm2-pa1', module: 2, type: 'assessment',
    title: 'Server Roles', label: 'Progress Assessment 1',
    file: { drive: DRIVE('1DGYdlmbmzr04vpV1noTCEx4XcmPMnWYA'), local: 'assets/documents/Module-2-Haja.pdf', name: 'Module 2, Haja.pdf' },
    summary: 'Advantages and disadvantages of six server roles.',
    note: {
      challenge: 'Give the advantages and disadvantages of common server roles.',
      approach: 'Took each role in turn and paired a practical benefit with the risk that comes with centralising that service.',
      outcome: 'A side-by-side view of file, print, web, remote access, application and email services, each with a concrete example.'
    },
    submission: [
      { q: '1. File Services', a: [
        '<strong>Advantages:</strong> File services allow files to be stored in one central location so that different users can access them. It also makes it easier to organize and back up files. For example, employees in an organization can access the same shared files without having to keep separate copies on every computer.',
        '<strong>Disadvantages:</strong> If the file server has a problem or goes down, users may not be able to access the files. It also needs proper security because many users can access the stored files.'
      ]},
      { q: '2. Print Services', a: [
        '<strong>Advantages:</strong> Print services allow many users to share one printer through the network. This is useful because an organization does not need to provide a separate printer for every computer. It can also allow users to share an expensive or high-quality printer.',
        '<strong>Disadvantages:</strong> If the print server or network has a problem, users may not be able to print. There can also be delays when many users send documents to the printer at the same time.'
      ]},
      { q: '3. Web Services', a: [
        '<strong>Advantages:</strong> Web services allow users to access websites and web pages using their browsers. Businesses can use web servers for research, sales, customer support, and providing products or services online.',
        '<strong>Disadvantages:</strong> A web server needs proper maintenance and security because it may be accessible through the Internet. If the server goes down, users may not be able to access the website or service.'
      ]},
      { q: '4. Remote Access', a: [
        '<strong>Advantages:</strong> Remote access allows users to connect to a server or network even when they are not physically in the office. For example, a person working from home can access company files and other network resources through a VPN.',
        '<strong>Disadvantages:</strong> Remote access can create security risks if it is not properly protected. Unauthorized people may try to access the network, so proper authentication and security are important.'
      ]},
      { q: '5. Application Server', a: [
        "<strong>Advantages:</strong> An application server provides an environment where server-based applications can run. It can also handle some of the processing instead of making the user's computer do everything. This is useful for business applications such as sales tracking and inventory systems.",
        '<strong>Disadvantages:</strong> Application servers can be more expensive to maintain because they need enough processing power and storage to handle applications and users. If the server fails, the applications depending on it may also become unavailable.'
      ]},
      { q: '6. Email Server', a: [
        '<strong>Advantages:</strong> An email server stores and manages electronic messages between users. It allows an organization to manage its email accounts in one place and makes communication easier.',
        '<strong>Disadvantages:</strong> Email servers need proper security because they can be targets of spam, phishing, and other attacks. If the email server becomes unavailable, users may not be able to send or receive messages.'
      ]}
    ]
  },
  {
    id: 'm2-pa2', module: 2, type: 'assessment',
    title: 'Expansion Slots', label: 'Progress Assessment 2',
    file: { drive: DRIVE('1DGYdlmbmzr04vpV1noTCEx4XcmPMnWYA'), local: 'assets/documents/Module-2-Haja.pdf', name: 'Module 2, Haja.pdf' },
    summary: 'Why expansion slots matter in a server-type computer.',
    note: {
      challenge: 'Enumerate and discuss the importance of expansion slots to a server.',
      approach: 'Framed slots as the server’s upgrade path and listed five concrete reasons, then named the slot types from the module.',
      outcome: 'Five reasons, from adding hardware to avoiding a full replacement, plus the module’s slot types with PCI and PCI Express noted as current.'
    },
    submission: [
      { q: 'How important are expansion slots to a server-type computer? Enumerate and discuss their importance.', a: [
        'Expansion slots are important because they allow additional hardware devices to be installed in a computer or server. They give the server the ability to be upgraded without replacing the whole motherboard.',
        'Some of their importance includes:',
        { list: [
          '<strong>Adding new hardware</strong> – Expansion slots allow devices such as network cards and other expansion cards to be installed.',
          '<strong>Improving performance</strong> – A server can be upgraded with better hardware when more performance is needed.',
          '<strong>Network expansion</strong> – A network card can be added when the server needs additional or different network connections.',
          '<strong>Future upgrades</strong> – Expansion slots make it easier to upgrade the computer as the needs of the organization change.',
          '<strong>Avoiding a complete replacement</strong> – Instead of replacing the entire motherboard or computer, a compatible expansion card can be added.'
        ]},
        'Examples of expansion slots mentioned in the module include AGP, AMR, CNR, EISA, ISA, PCI, and PCI Express. Many of the older types are now obsolete, while PCI and PCI Express are more commonly encountered.'
      ]}
    ]
  },
  {
    id: 'm2-pa3', module: 2, type: 'assessment',
    title: 'Memory Slot', label: 'Progress Assessment 3',
    file: { drive: DRIVE('1DGYdlmbmzr04vpV1noTCEx4XcmPMnWYA'), local: 'assets/documents/Module-2-Haja.pdf', name: 'Module 2, Haja.pdf' },
    summary: 'Why memory slots are colour-coded, and why that matters.',
    note: {
      challenge: 'Explain why memory slots have different colours and why it is important.',
      approach: 'Connected slot colours to memory configurations such as dual-channel, then added practical installation checks.',
      outcome: 'A short answer covering slot pairing, supported RAM types and slot availability.'
    },
    submission: [
      { q: 'Why do memory slots have different colors? And why is it important?', a: [
        'Memory slots can have different colors to help users identify which slots should be used together, especially when the motherboard supports a specific memory configuration such as dual-channel memory.',
        'The colors make it easier to know where to install the RAM sticks. This is important because installing the RAM in the correct slots can help the computer use the memory properly.',
        'It is also important to check the type of RAM supported by the motherboard before buying or installing memory. The number of available memory slots is also important because if all slots are already occupied, some existing RAM may need to be removed before adding new memory.'
      ]}
    ]
  },
  {
    id: 'm2-pa4', module: 2, type: 'assessment',
    title: 'eSATA', label: 'Progress Assessment 4',
    file: { drive: DRIVE('1DGYdlmbmzr04vpV1noTCEx4XcmPMnWYA'), local: 'assets/documents/Module-2-Haja.pdf', name: 'Module 2, Haja.pdf' },
    summary: 'Disadvantages of the eSATA interface.',
    note: {
      challenge: 'Cite some disadvantages of eSATA.',
      approach: 'Acknowledged eSATA’s speed, then compared it against USB on power, availability, convenience and compatibility.',
      outcome: 'Four disadvantages, each tied to a practical situation.'
    },
    submission: [
      { q: 'Cite some disadvantages of eSATA.', a: [
        'Although eSATA has advantages such as fast transfer speeds and support for external drives, it also has some disadvantages.',
        { list: [
          'It may require a separate power source for some external devices because the eSATA connection itself does not normally provide the same power as USB.',
          'It is less common today compared with newer USB connections, so some modern computers may not have an eSATA port.',
          'It is less convenient for some devices because USB is more widely supported and can provide both data and power through one connection.',
          'Compatibility can be an issue when connecting older eSATA devices to newer computers without the proper port or adapter.'
        ]}
      ]}
    ]
  },
  {
    id: 'm2-pa5', module: 2, type: 'assessment',
    title: 'HDD', label: 'Progress Assessment 5',
    file: { drive: DRIVE('1DGYdlmbmzr04vpV1noTCEx4XcmPMnWYA'), local: 'assets/documents/Module-2-Haja.pdf', name: 'Module 2, Haja.pdf' },
    summary: 'Whether a computer can run without a hard drive, and storage sizes from smallest to largest.',
    note: {
      challenge: 'Decide whether a computer can work without a hard drive, and order hard drive storage sizes.',
      approach: 'Distinguished “no HDD” from “no storage at all”, using the module’s point that SSDs are now common primary drives.',
      outcome: 'A qualified yes (an SSD can replace the HDD), and the GB → TB → PB scale with typical capacities.'
    },
    submission: [
      { q: '1. Can a computer work without a hard drive? Discuss your answer.', a: [
        'Yes, a computer can work without a traditional HDD, but it still needs some form of storage if it needs to have an operating system and save files.',
        'For example, modern computers can use an SSD (Solid-State Drive) instead of an HDD. The module explains that SSDs are now commonly used as the primary storage device because they are faster than HDDs. An HDD can also be used as a secondary drive for storing documents, downloads, music, videos, and other files.',
        'Therefore, a computer does not necessarily need an HDD specifically, but it normally needs a storage device such as an SSD to install the operating system and store programs and files.'
      ]},
      { q: '2. Enumerate the different storage sizes of hard drives from smallest to largest.', a: [
        'Common storage capacities can be arranged from smaller to larger as follows:',
        { list: ['GB (Gigabyte)', 'TB (Terabyte)', 'PB (Petabyte)'] },
        'For example:',
        '<strong>500 GB → 1 TB → 2 TB → 4 TB → 8 TB → 16 TB</strong>',
        'The actual capacity of hard drives can vary depending on the model. The important idea is that 1 TB is larger than 1 GB, and 1 PB is larger than 1 TB.'
      ]}
    ]
  },

  /* ============================ MODULE 3 ============================ */
  {
    id: 'm3-pa1', module: 3, type: 'assessment',
    title: 'Hardware Selection', label: 'Progress Assessment 1',
    file: { drive: DRIVE('12N5-Mcb_7MOniu7Cro4bqNxJALCDAR5j'), local: 'assets/documents/Module-3-Haja.pdf', name: 'Module 3, Haja.pdf' },
    summary: 'Choosing server hardware for the workload it must support.',
    note: {
      challenge: 'Discuss how hardware should be selected when setting up a server.',
      approach: 'Went component by component (CPU, RAM, storage, network), then added redundancy and scalability, and closed with a small-office vs large-company comparison.',
      outcome: 'A set of selection criteria anchored to the server’s purpose and user load.'
    },
    submission: [
      { q: null, a: [
        'Hardware selection is important when setting up a server because the hardware affects how well the server will perform. The hardware should be chosen based on what the server will be used for and how many users or applications it needs to support.',
        'The CPU is important because it handles the processing of tasks. A server that needs to run many applications or handle many users will need enough processing power. RAM is also important because it allows the server to handle programs and data while they are running. If the server does not have enough RAM, its performance can become slower.',
        'Storage capacity is needed for the operating system, applications, databases, and files. The type and amount of storage should depend on how much data the server needs to keep. Network connectivity is also important because servers usually need to communicate with many computers and devices through a network.',
        'For important systems, redundancy and high availability are also necessary. Redundant hardware can help keep a server running even if one component fails. This is especially important for systems that need to be available most of the time, such as business applications or databases.',
        'Another factor is scalability. A server should be able to accept upgrades when the needs of the organization increase. For example, more RAM, additional storage, or better network hardware can be added in the future.',
        'For example, a small office file server may not need the same hardware as a server used by a large company. A large company may need a more powerful CPU, more RAM, larger storage, and better network connectivity because it has more users and data.'
      ]}
    ]
  },
  {
    id: 'm3-pa2', module: 3, type: 'assessment',
    title: 'Operating System Selection', label: 'Progress Assessment 2',
    file: { drive: DRIVE('12N5-Mcb_7MOniu7Cro4bqNxJALCDAR5j'), local: 'assets/documents/Module-3-Haja.pdf', name: 'Module 3, Haja.pdf' },
    summary: 'Choosing between Ubuntu Server, CentOS, Debian and Windows Server.',
    note: {
      challenge: 'Discuss how to choose the right operating system for a server.',
      approach: 'Listed the decision factors first, profiled four server operating systems, then matched them to example organisations.',
      outcome: 'A decision guide: Windows Server for Microsoft-centred shops, Ubuntu Server or Debian for web applications, weighed against security, compatibility and staff skills.'
    },
    submission: [
      { q: null, a: [
        'Choosing the right operating system is important because the operating system manages the server and allows applications and hardware to work properly. The choice should depend on the purpose of the server, the hardware, the applications that will be used, security, stability, and available support.',
        'Ubuntu Server is a popular Linux option and can be used for web servers, application servers, and other network services. It has a large community, which makes it easier to find guides and solutions when problems occur.',
        'CentOS has been commonly used for servers because of its stability and its relationship with the Red Hat ecosystem. It can be suitable for organizations that want a Linux-based server environment.',
        'Debian is also known for being stable and is commonly used for different types of servers. It can be a good choice when an organization wants a reliable Linux operating system.',
        'Windows Server is useful when the organization depends on Microsoft-based applications and services. It can also be easier for administrators who are already familiar with the Windows environment.',
        'Security is another important factor. The operating system should receive updates and security fixes to help protect the server. Hardware and software compatibility should also be checked before installation.',
        "For example, a company that mainly uses Microsoft applications may choose Windows Server, while an organization running web applications may choose Ubuntu Server or Debian. The IT team should consider the server's purpose, available hardware, applications, security requirements, and the skills of the people who will manage it before making a decision."
      ]}
    ]
  },
  {
    id: 'm3-pa3', module: 3, type: 'assessment',
    title: 'Server Installation Process', label: 'Progress Assessment 3',
    file: { drive: DRIVE('12N5-Mcb_7MOniu7Cro4bqNxJALCDAR5j'), local: 'assets/documents/Module-3-Haja.pdf', name: 'Module 3, Haja.pdf' },
    summary: 'The steps from assembling hardware to testing and securing a new server.',
    note: {
      challenge: 'Describe the server installation process.',
      approach: 'Wrote the process in order, from hardware assembly and boot configuration through OS install, drivers, updates and configuration, to testing and monitoring.',
      outcome: 'A six-stage installation procedure (shown as steps in the Module 3 panel).'
    },
    submission: [
      { q: null, a: [
        'Installing a server should be done carefully because mistakes during the installation can cause problems later. The first step is to prepare and assemble the server hardware. The CPU, RAM, storage devices, network components, and other hardware should be installed correctly.',
        'After assembling the hardware, the power connections should be checked and the server should be tested to make sure it starts properly. The network connection should also be checked because the server will normally need to communicate with other computers and devices.',
        'The next step is to prepare the correct operating system installation media. The server should be configured to boot from the correct installation device, such as a USB drive or other supported media. The BIOS/UEFI settings may also need to be configured so that the server can recognize the hardware and boot from the installation media.',
        'After this, the operating system can be installed. Once the installation is finished, the necessary drivers should be installed so that the hardware can work correctly. The system should also be updated to make sure it has the latest available updates and fixes.',
        'After the basic installation, the server needs to be configured according to its purpose. This may include network settings, user accounts, server services, and other required configurations.',
        'Finally, the server should be tested and monitored. Testing helps make sure that the services and applications are working correctly. Monitoring can help identify performance problems or other issues. Security measures should also be applied to protect the server from possible threats.',
        'Overall, proper hardware installation, correct OS installation, updates, testing, monitoring, and security are all important for making the server stable, reliable, and ready to provide its intended services.'
      ]}
    ]
  },

  /* ============================ MODULE 4 ============================ */
  {
    id: 'm4-pa1', module: 4, type: 'assessment',
    title: 'TCP: Reliable, Connection-Oriented Transport', label: 'Progress Assessment 1',
    file: { drive: DRIVE('1OhM7CkNyMqQXKMQF_rq8kTUq1sHWhudp'), local: 'assets/documents/Module-4-Haja.pdf', name: 'Module 4, Haja.pdf' },
    summary: 'TCP’s characteristics and why its reliability matters for web browsing and file transfer.',
    note: {
      challenge: 'Discuss TCP as a reliable, connection-oriented protocol and how it keeps data accurate and in order.',
      approach: 'Explained connection setup, acknowledgments and sequence numbers, then showed the consequences with web pages and file transfers.',
      outcome: 'A clear link between TCP’s mechanisms and the applications that depend on them.'
    },
    submission: [
      { q: "Discuss the characteristics and advantages of Transmission Control Protocol (TCP) as a reliable and connection-oriented transport layer protocol. How does TCP ensure data delivery accuracy and maintain the correct order of data packets? Illustrate the importance of TCP's reliability in critical applications like web browsing and file transfers.", a: [
        'TCP is a transport layer protocol that provides reliable and connection-oriented communication between devices. Before sending data, TCP first establishes a connection between the devices. It also makes sure that data packets are delivered correctly and in the proper order.',
        'TCP uses acknowledgments to check if the receiver successfully received the data. If a packet is lost, TCP can retransmit it. It also uses sequence numbers so the packets can be arranged in the correct order when they arrive.',
        'The reliability of TCP is important in applications like web browsing and file transfers. For example, when opening a website, the files, images, and other resources need to be received correctly. In file transfer, losing or changing parts of a file can make it incomplete or corrupted. Because of this, TCP is useful for applications that need accurate and orderly data transmission.'
      ]}
    ]
  },
  {
    id: 'm4-pa2', module: 4, type: 'assessment',
    title: 'TCP Acknowledgment and Retransmission', label: 'Progress Assessment 2',
    file: { drive: DRIVE('1OhM7CkNyMqQXKMQF_rq8kTUq1sHWhudp'), local: 'assets/documents/Module-4-Haja.pdf', name: 'Module 4, Haja.pdf' },
    summary: 'How ACKs and timeouts drive retransmission, and the cost to network performance.',
    note: {
      challenge: 'Describe TCP’s acknowledgment and retransmission mechanisms and their effect on performance.',
      approach: 'Traced a packet through ACK, timeout and resend, then weighed the reliability gained against the extra traffic.',
      outcome: 'An explanation of the ACK/timeout loop and the reliability-versus-speed trade-off.'
    },
    submission: [
      { q: 'Describe the mechanisms employed by TCP for acknowledgment and retransmission of data packets. How does TCP ensure that lost or corrupted packets are retransmitted and received successfully? Discuss the role of acknowledgment in guaranteeing error-free data transmission and the impact of retransmission on network performance.', a: [
        'TCP uses acknowledgment or ACK to confirm that a data packet was successfully received. When the receiver gets a TCP packet, it sends an acknowledgment back to the sender.',
        'If the sender does not receive an ACK within the specified timeout period, it assumes that the packet may have been lost during transmission. The sender then retransmits the packet. This process continues until the sender receives an acknowledgment from the receiver.',
        'Acknowledgment and retransmission help TCP make sure that data is delivered accurately and that packets are not simply lost in transit. However, retransmitting packets can also affect network performance because it causes additional data to be sent. Even so, this is important for applications where reliable and complete data is more important than speed.'
      ]}
    ]
  },
  {
    id: 'm4-pa3', module: 4, type: 'assessment',
    title: 'TCP vs UDP', label: 'Progress Assessment 3',
    file: { drive: DRIVE('1OhM7CkNyMqQXKMQF_rq8kTUq1sHWhudp'), local: 'assets/documents/Module-4-Haja.pdf', name: 'Module 4, Haja.pdf' },
    summary: 'Comparing the two transport protocols and matching each to applications.',
    note: {
      challenge: 'Compare TCP and UDP and say where each is the better fit.',
      approach: 'Contrasted connection setup, reliability and overhead, then sorted applications by whether accuracy or latency matters more.',
      outcome: 'TCP for web, email and file transfer; UDP for live video, online gaming and VoIP.'
    },
    submission: [
      { q: 'Compare and contrast TCP and User Datagram Protocol (UDP) as two widely used transport layer protocols. Discuss the key differences in their communication approach, reliability, and error handling mechanisms. Explain the scenarios where TCP is more suitable, and those where UDP shines, considering applications like real-time video streaming, online gaming, and voice over IP (VoIP).', a: [
        'TCP and UDP are both transport layer protocols, but they work differently. TCP is connection-oriented, which means it establishes a connection before data is transferred. It also provides reliable delivery, uses acknowledgments, and can retransmit lost packets.',
        'UDP, on the other hand, is connectionless. It does not need to establish a connection before sending data and does not guarantee that packets will be delivered or arrive in the correct order. Because it has less overhead, UDP can provide faster communication and lower latency.',
        'TCP is more suitable for applications that need accurate and complete data, such as web browsing, email, and file transfers. UDP is more suitable for time-sensitive applications such as real-time video streaming, online gaming, and Voice over IP (VoIP). In these applications, speed and low latency can be more important than having every packet arrive perfectly.'
      ]}
    ]
  },
  {
    id: 'm4-pa4', module: 4, type: 'assessment',
    title: 'TCP Three-Way Handshake', label: 'Progress Assessment 4',
    file: { drive: DRIVE('1OhM7CkNyMqQXKMQF_rq8kTUq1sHWhudp'), local: 'assets/documents/Module-4-Haja.pdf', name: 'Module 4, Haja.pdf' },
    summary: 'SYN, SYN-ACK, ACK: how TCP confirms both sides are ready.',
    note: {
      challenge: 'Explain the three-way handshake and how it guarantees both devices are ready.',
      approach: 'Described each of the three packets and who sends it, then explained what each confirms.',
      outcome: 'The SYN → SYN-ACK → ACK sequence (shown as steps in the Module 4 panel).'
    },
    submission: [
      { q: 'Explain the three-way handshake process of TCP for establishing a connection between devices. How does the three-way handshake guarantee the readiness of both the client and server for data exchange? Describe the sequence of steps involved in the handshake and its significance in ensuring a reliable communication channel.', a: [
        'The TCP three-way handshake is the process used to establish a connection between two devices before data transfer begins. It makes sure that both the client and server are ready to communicate.',
        'There are three steps:',
        { list: [
          '<strong>SYN (Synchronize)</strong> – The client sends a SYN packet to the server to request a connection.',
          "<strong>SYN-ACK (Synchronize-Acknowledge)</strong> – The server responds with a SYN-ACK packet. This acknowledges the client's request and shows that the server is ready to establish the connection.",
          '<strong>ACK (Acknowledgment)</strong> – The client sends an ACK packet back to the server.'
        ]},
        'After this, the connection is established and data transfer can begin.',
        'The three-way handshake is important because it allows both devices to confirm that they are ready for communication. It helps TCP establish a reliable connection before the actual data exchange starts.'
      ]}
    ]
  },

  /* ============================ MODULE 5 ============================ */
  {
    id: 'm5-pa1', module: 5, type: 'assessment',
    title: 'DNS', label: 'Progress Assessment 1',
    file: { drive: DRIVE('11w9vwIeqJRt7OjNB8EIy_NWPUGr_6vbm'), local: 'assets/documents/Module-5-Haja.pdf', name: 'Module 5, Haja.pdf' },
    summary: 'DNS as a distributed database, the resolution chain, and managing DNS at scale.',
    note: {
      challenge: 'Explain how DNS translates names to IP addresses, the roles of recursive and authoritative servers, and the benefits and challenges of DNS at scale.',
      approach: 'Used the phonebook analogy, then followed a query from the resolver through root, TLD and authoritative servers, including caching.',
      outcome: 'A step-by-step account of resolution and why distribution makes DNS scalable and reliable (shown as steps in the Module 5 panel).'
    },
    submission: [
      { q: 'The Domain Name System (DNS) is a critical component of the internet infrastructure. Explain how DNS functions as a decentralized and distributed database to translate human-readable domain names into numerical IP addresses. Discuss the significance of this translation process in enabling seamless internet communication and user-friendly access to online resources. Analyze the role of recursive DNS resolvers and authoritative DNS servers in the DNS resolution process, and evaluate the benefits of iterative querying in locating the correct IP address associated with a requested domain name. Consider the impact of DNS on internet usability, scalability, and reliability, and discuss potential challenges and solutions in managing DNS configurations in large-scale network environments.', a: [
        'DNS is an important part of the internet because it translates human-readable domain names into IP addresses. For example, instead of remembering a numerical IP address, users can simply type a domain name when accessing a website. DNS works like a phonebook of the internet.',
        'DNS is decentralized and distributed, meaning that DNS information is stored across many servers around the world. This makes the system more reliable and allows it to handle many users and requests.',
        "The recursive DNS resolver receives the request from the user's device and looks for the IP address. If the answer is already cached, it can return it immediately. If it does not have the answer, it starts looking through the DNS hierarchy.",
        'The authoritative DNS server stores the actual DNS records for a specific domain. The recursive resolver eventually contacts this server to get the correct IP address.',
        'Iterative querying helps the resolver find the correct server step by step. It can first contact the root DNS server, then the TLD server, and finally the authoritative DNS server. After getting the IP address, the resolver can cache the information for future requests.',
        'DNS makes the internet easier to use because people do not need to memorize IP addresses. It also helps the internet scale because DNS information is distributed among many servers. The distributed structure also provides reliability. However, managing DNS in a large network can be challenging because there can be many domain records and configurations to maintain. Proper organization, correct configurations, and caching can help make DNS management more efficient.'
      ]}
    ]
  },
  {
    id: 'm5-pa2', module: 5, type: 'assessment',
    title: 'DHCP', label: 'Progress Assessment 2',
    file: { drive: DRIVE('11w9vwIeqJRt7OjNB8EIy_NWPUGr_6vbm'), local: 'assets/documents/Module-5-Haja.pdf', name: 'Module 5, Haja.pdf' },
    summary: 'Automatic IP assignment, leasing, server configuration and DHCP security.',
    note: {
      challenge: 'Explain how DHCP simplifies administration, how leasing works, what to configure, and how to secure it.',
      approach: 'Contrasted DHCP with manual configuration, explained the lease lifecycle, listed the server settings including exclusions and reservations, and closed on security.',
      outcome: 'A complete picture of DHCP from assignment to lease renewal to protecting the network against unauthorized DHCP.'
    },
    submission: [
      { q: 'Dynamic Host Configuration Protocol (DHCP) is a critical network service that automates the assignment of IP addresses and other network configurations to devices on a network. Explain how DHCP simplifies network administration and eliminates the need for manual IP address configuration. Discuss the benefits of using DHCP in optimizing IP address allocation, reducing IP address conflicts, and supporting the dynamic nature of modern computer networks. Explore the concept of DHCP leasing and its impact on network efficiency and resource management. Evaluate the challenges and considerations in DHCP server configuration, including defining DHCP pools, lease durations, default gateways, and DNS server addresses. Analyze the potential risks and security implications related to DHCP, and discuss best practices for securing DHCP infrastructure to prevent unauthorized access and ensure network integrity.', a: [
        'DHCP is a network service that automatically gives devices an IP address and other network settings. Without DHCP, an administrator would have to manually configure the IP address, subnet mask, default gateway, and other settings for every device.',
        'DHCP makes network administration easier because IP addresses can be assigned automatically. It also helps reduce IP address conflicts because the DHCP server manages the available addresses and assigns them to devices. This is useful in networks where many devices frequently connect and disconnect.',
        'DHCP also uses IP address leasing. A device can use an assigned IP address for a specific period of time. When the lease is close to expiring, the device can request a renewal. If the lease is not renewed, the IP address can be returned to the DHCP pool and assigned to another device. This helps manage IP addresses efficiently.',
        'When configuring a DHCP server, the administrator needs to consider the available DHCP pool, lease duration, default gateway, and DNS server addresses. Exclusions and reservations can also be configured. Exclusions prevent certain IP addresses from being assigned, while reservations allow a particular device to consistently receive the same IP address.',
        "DHCP also needs to be properly secured because unauthorized DHCP activity can affect the network's IP configuration. Administrators should properly manage the DHCP server and its settings and make sure that only authorized devices or servers can provide DHCP services. Proper configuration and monitoring can help protect the network and maintain reliable communication."
      ]}
    ]
  },

  /* ============================ ASSIGNMENT ============================ */
  {
    id: 'a1', module: 1, type: 'assignment',
    title: 'The OS as Invisible Manager', label: 'Assignment',
    file: { drive: DRIVE('1rPan4clWKZ4UeHLPoMzKrKnkP1l7-XNg'), local: 'assets/documents/Assignment-Haja.pdf', name: 'Assignment, Haja.pdf' },
    summary: 'Three reasoning questions: how the OS makes programs appear to run at once, where hardware ends and the OS begins, and how to share one printer between two jobs.',
    topic: 'Operating system fundamentals (related to Module 1)',
    note: {
      challenge: 'Reason, in your own words, about how an OS creates the illusion of simultaneous programs, what it does as an intermediary, and how it should resolve competition for a single device.',
      approach: 'Answered each scenario from first principles: CPU time-sharing for the illusion, the OS as middleman for portability and protection, and a queue with stated priorities for the printer.',
      outcome: 'Argued for an ordering rule for print jobs (urgency first, then arrival order, then file size) and justified it.'
    },
    submission: [
      { q: '1. The “Invisible Manager” Concept', a: [
        '<em>Imagine you are using a computer with several applications open: a web browser, a music player, and a word processor. Even though you only have one (or a few) CPUs, all these programs seem to run at once.</em>'
      ]},
      { q: 'In your own words, how do you think the OS manages to “trick” the user into thinking everything is happening simultaneously?', a: [
        "The OS does this by sharing the CPU between the different programs very quickly. It gives one program a short amount of time to use the CPU, then switches to another program, and keeps doing this repeatedly. Since the switching happens very fast, we don't really notice it. That is why it looks like the browser, music player, and word processor are all running at the same time, even though the CPU is actually switching between them."
      ]},
      { q: 'What might happen if the OS stopped managing the hardware and let the applications talk to the CPU directly?', a: [
        "If the OS stopped managing the hardware, the computer could become disorganized and unsafe. Different programs might compete for the CPU, and one program could use too much of it and cause the others to slow down or freeze. A program could also accidentally access or change another program's data. There could also be problems if two programs try to use the same device at the same time. Without the OS managing everything, errors, crashes, or even data loss could happen more easily."
      ]},
      { q: '2. Defining the Boundary — Where does the “Hardware” end and the “Operating System” begin? Discuss the role of the OS as an intermediary.', a: [
        'Hardware refers to the physical parts of the computer, such as the CPU, memory, disk, keyboard, screen, and network card. The operating system is software that manages these hardware resources and allows other programs to use them.',
        'The OS acts as a middleman between applications and the hardware. For example, when an application needs to save a file or display something on the screen, it asks the OS to do it instead of directly controlling the hardware. The OS then manages the request and makes sure the hardware is used properly. It also helps separate the resources of different programs so they do not interfere with each other.'
      ]},
      { q: 'Why can’t a software developer simply write a program that works on every piece of hardware in the world without an OS?', a: [
        'A developer cannot easily do this because different computers and hardware can work in different ways. For example, different sound cards, graphics chips, or Wi-Fi devices may use different commands.',
        'Without an OS, the developer would have to make the program understand the specific details of every type of hardware. That would be very difficult to maintain. The OS makes this easier by providing common services, such as opening files, displaying things on the screen, and sending data. Because of this, developers can make programs that work on different computers as long as the OS supports the needed services.'
      ]},
      { q: '3. Resource Competition — Suppose two different programs want to print a document at the exact same time, but there is only one printer. How should the Operating System decide who goes first?', a: [
        'The OS should put the two printing jobs in a queue and normally let the job that arrived first go first. This is fair because the programs are handled based on when they requested the printer. However, if one job is more urgent, the OS could give it priority when necessary.'
      ]},
      { q: 'What criteria (fairness, urgency, size of the file) should be used to make this decision? Justify your logic.', a: [
        'For me, I would consider urgency first, then fairness, and then the size of the file. Urgency should come first because some documents may be needed immediately, especially if there is a deadline or an important task. If the jobs have the same level of urgency, fairness should be considered, such as letting the job that arrived first go first. File size can be considered last. If everything else is equal, printing the smaller file first could help finish the jobs faster.'
      ]}
    ]
  }
];

/* Page images of the original PDFs (assets/pages/), rendered from the files themselves.
   PAGE_FILES: file name -> image prefix and page count.  PAGE_RANGES: submission -> [first page, last page]. */
const PAGE_FILES = {"Assignment, Haja.pdf": {"key": "asg", "pages": 2}, "Module 1, Haja.pdf": {"key": "m1", "pages": 3}, "Module 2, Haja.pdf": {"key": "m2", "pages": 5}, "Module 3, Haja.pdf": {"key": "m3", "pages": 3}, "Module 4, Haja.pdf": {"key": "m4", "pages": 3}, "Module 5, Haja.pdf": {"key": "m5", "pages": 3}};
const PAGE_STARTS = {"a1": 0.0, "m1-pa1": 0.2408, "m1-pa2": 0.5478, "m2-pa1": 0.2408, "m2-pa2": 0.1315, "m2-pa3": 0.6256, "m2-pa4": 0.1466, "m2-pa5": 0.4502, "m3-pa1": 0.2408, "m3-pa2": 0.0914, "m3-pa3": 0.0914, "m4-pa1": 0.2079, "m4-pa2": 0.6443, "m4-pa3": 0.262, "m4-pa4": 0.7384, "m5-pa1": 0.2079, "m5-pa2": 0.2268};   /* where each submission's heading sits on its first page (0 = top) */
const PAGE_RANGES = {"a1": [1, 2], "m1-pa1": [1, 2], "m1-pa2": [2, 3], "m2-pa1": [1, 2], "m2-pa2": [3, 3], "m2-pa3": [3, 4], "m2-pa4": [4, 4], "m2-pa5": [4, 5], "m3-pa1": [1, 1], "m3-pa2": [2, 2], "m3-pa3": [3, 3], "m4-pa1": [1, 1], "m4-pa2": [1, 2], "m4-pa3": [2, 2], "m4-pa4": [2, 3], "m5-pa1": [1, 2], "m5-pa2": [2, 3]};

/* Course structure: how the five modules group into three stages (Course overview page). */
const STAGES = [
  { n: 1, title: 'The operating system', text: 'What an OS is, why it was needed, and how it manages the CPU.', ideas: ['History and generations of computers', 'CPU parts: CU and ALU', 'The instruction cycle', 'Sharing the CPU between programs'], modules: [1] },
  { n: 2, title: 'Servers', text: 'What a server provides, the hardware behind it, and how to install one.', ideas: ['Server roles and their trade-offs', 'Expansion slots, memory and storage', 'Choosing hardware and a server OS', 'The installation process'], modules: [2, 3] },
  { n: 3, title: 'Networks', text: 'The protocols that move data and the services that keep a network usable.', ideas: ['TCP reliability and the three-way handshake', 'TCP vs UDP', 'DNS name resolution', 'DHCP address leasing'], modules: [4, 5] }
];

/* Featured on the Home page (ids from OUTPUTS). */
const FEATURED = ['a1', 'm4-pa4', 'm5-pa1'];

/* -------------------------------------------------------------------------
   Skills — every skill points to the outputs that demonstrate it.
   ------------------------------------------------------------------------- */
const SKILLS = [
  { icon: 'bi-cpu', name: 'Operating System Fundamentals', text: 'I can explain how an OS shares one CPU between programs, why it sits between software and hardware, and how the CPU carries out an instruction.', evidence: ['a1', 'm1-pa1', 'm1-pa2'] },
  { icon: 'bi-hdd-rack', name: 'Server Concepts', text: 'I can weigh the benefits and risks of common server roles and explain how expansion slots, memory layout and storage choices affect a server.', evidence: ['m2-pa1', 'm2-pa2', 'm2-pa3', 'm2-pa4', 'm2-pa5'] },
  { icon: 'bi-motherboard', name: 'System Installation', text: 'I can choose server hardware and an operating system for a workload and lay out an installation from assembly through testing, monitoring and security.', evidence: ['m3-pa1', 'm3-pa2', 'm3-pa3'] },
  { icon: 'bi-diagram-3', name: 'Network Protocols and Services', text: 'I can explain how TCP delivers data reliably, compare TCP with UDP for real applications, and describe how DNS resolves names and DHCP leases addresses.', evidence: ['m4-pa1', 'm4-pa2', 'm4-pa3', 'm4-pa4', 'm5-pa1', 'm5-pa2'] },
  { icon: 'bi-journal-text', name: 'Technical Documentation', text: 'I can write structured explanations of technical topics, use everyday examples, and state plainly where the source material ends.', evidence: ['m1-pa1', 'm3-pa3', 'm5-pa1'] },
  { icon: 'bi-signpost-split', name: 'Problem-Solving', text: 'I can propose a rule for a resource conflict, justify the order of my criteria, and match OS and protocol choices to the situation.', evidence: ['a1', 'm3-pa2', 'm4-pa3'] }
];
