{\rtf1\ansi\ansicpg1252\cocoartf2580
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red71\green137\blue205;\red255\green255\blue255;\red202\green202\blue202;
\red212\green212\blue212;\red194\green126\blue101;\red54\green192\blue160;\red202\green202\blue202;}
{\*\expandedcolortbl;;\cssrgb\c33936\c61427\c84130;\cssrgb\c100000\c100000\c100000;\cssrgb\c83229\c83229\c83125;
\cssrgb\c86370\c86370\c86262;\cssrgb\c80778\c56830\c46925;\cssrgb\c23956\c78894\c69047;\cssrgb\c83137\c83137\c83137;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\sl420\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4  cn \cf5 \strokec5 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 '@/lib/utils'\cf5 \strokec5 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4  \cf7 \strokec7 Slot\cf4 \strokec4  \cf5 \strokec5 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 '@radix-ui/react-slot'\cf5 \strokec5 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4  cva \cf5 \strokec5 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 'class-variance-authority'\cf5 \strokec5 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf7 \strokec7 React\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 'react'\cf5 \strokec5 ;\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  buttonVariants \cf5 \strokec5 =\cf4 \strokec4  cva\cf5 \strokec5 (\cf4 \strokec4 \
  \cf6 \strokec6 'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf5 \strokec5 \{\cf4 \strokec4 \
    variants\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
      variant\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
        \cf2 \strokec2 default\cf5 \strokec5 :\cf4 \strokec4  \cf6 \strokec6 'bg-primary text-primary-foreground hover:bg-primary/90'\cf5 \strokec5 ,\cf4 \strokec4 \
        destructive\cf5 \strokec5 :\cf4 \strokec4 \
          \cf6 \strokec6 'bg-destructive text-destructive-foreground hover:bg-destructive/90'\cf5 \strokec5 ,\cf4 \strokec4 \
        outline\cf5 \strokec5 :\cf4 \strokec4 \
          \cf6 \strokec6 'border border-input bg-background hover:bg-accent hover:text-accent-foreground'\cf5 \strokec5 ,\cf4 \strokec4 \
        secondary\cf5 \strokec5 :\cf4 \strokec4 \
          \cf6 \strokec6 'bg-secondary text-secondary-foreground hover:bg-secondary/80'\cf5 \strokec5 ,\cf4 \strokec4 \
        ghost\cf5 \strokec5 :\cf4 \strokec4  \cf6 \strokec6 'hover:bg-accent hover:text-accent-foreground'\cf5 \strokec5 ,\cf4 \strokec4 \
        link\cf5 \strokec5 :\cf4 \strokec4  \cf6 \strokec6 'text-primary underline-offset-4 hover:underline'\cf5 \strokec5 ,\cf4 \strokec4 \
      \cf5 \strokec5 \},\cf4 \strokec4 \
      size\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
        \cf2 \strokec2 default\cf5 \strokec5 :\cf4 \strokec4  \cf6 \strokec6 'h-10 px-4 py-2'\cf5 \strokec5 ,\cf4 \strokec4 \
        sm\cf5 \strokec5 :\cf4 \strokec4  \cf6 \strokec6 'h-9 rounded-md px-3'\cf5 \strokec5 ,\cf4 \strokec4 \
        lg\cf5 \strokec5 :\cf4 \strokec4  \cf6 \strokec6 'h-11 rounded-md px-8'\cf5 \strokec5 ,\cf4 \strokec4 \
        icon\cf5 \strokec5 :\cf4 \strokec4  \cf6 \strokec6 'h-10 w-10'\cf5 \strokec5 ,\cf4 \strokec4 \
      \cf5 \strokec5 \},\cf4 \strokec4 \
    \cf5 \strokec5 \},\cf4 \strokec4 \
    defaultVariants\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
      variant\cf5 \strokec5 :\cf4 \strokec4  \cf6 \strokec6 'default'\cf5 \strokec5 ,\cf4 \strokec4 \
      size\cf5 \strokec5 :\cf4 \strokec4  \cf6 \strokec6 'default'\cf5 \strokec5 ,\cf4 \strokec4 \
    \cf5 \strokec5 \},\cf4 \strokec4 \
  \cf5 \strokec5 \},\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 );\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf7 \strokec7 Button\cf4 \strokec4  \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 React\cf5 \strokec5 .\cf4 \strokec4 forwardRef\cf5 \strokec5 ((\{\cf4 \strokec4  className\cf5 \strokec5 ,\cf4 \strokec4  variant\cf5 \strokec5 ,\cf4 \strokec4  size\cf5 \strokec5 ,\cf4 \strokec4  asChild \cf5 \strokec5 =\cf4 \strokec4  \cf2 \strokec2 false\cf5 \strokec5 ,\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 props \cf5 \strokec5 \},\cf4 \strokec4  ref\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf7 \strokec7 Comp\cf4 \strokec4  \cf5 \strokec5 =\cf4 \strokec4  asChild \cf5 \strokec5 ?\cf4 \strokec4  \cf7 \strokec7 Slot\cf4 \strokec4  \cf5 \strokec5 :\cf4 \strokec4  \cf6 \strokec6 'button'\cf5 \strokec5 ;\cf4 \strokec4 \
  \cf2 \strokec2 return\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 \
    \cf5 \strokec5 <\cf7 \strokec7 Comp\cf4 \strokec4 \
      className\cf5 \strokec5 =\{\cf4 \strokec4 cn\cf5 \strokec5 (\cf4 \strokec4 buttonVariants\cf5 \strokec5 (\{\cf4 \strokec4  variant\cf5 \strokec5 ,\cf4 \strokec4  size\cf5 \strokec5 ,\cf4 \strokec4  className \cf5 \strokec5 \}))\}\cf4 \strokec4 \
      ref\cf5 \strokec5 =\{\cf4 \strokec4 ref\cf5 \strokec5 \}\cf4 \strokec4 \
      \cf5 \strokec5 \{...\cf4 \strokec4 props\cf5 \strokec5 \}\cf4 \strokec4 \
    />\
  \cf5 \strokec5 );\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 \});\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 Button\cf5 \strokec5 .\cf4 \strokec4 displayName \cf5 \strokec5 =\cf4 \strokec4  \cf6 \strokec6 'Button'\cf5 \strokec5 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4  \cf7 \strokec7 Button\cf5 \strokec5 ,\cf4 \strokec4  buttonVariants \cf5 \strokec5 \};\cf8 \cb1 \strokec8 \
}