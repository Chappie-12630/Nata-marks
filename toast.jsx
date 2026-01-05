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
\cf2 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 *\cf4 \strokec4  as \cf7 \strokec7 ToastPrimitives\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 '@radix-ui/react-toast'\cf5 \strokec5 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4  cva \cf5 \strokec5 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 'class-variance-authority'\cf5 \strokec5 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4  \cf7 \strokec7 X\cf4 \strokec4  \cf5 \strokec5 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 'lucide-react'\cf5 \strokec5 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf7 \strokec7 React\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 'react'\cf5 \strokec5 ;\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  \cf7 \strokec7 ToastProvider\cf4 \strokec4  \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Provider\cf5 \strokec5 ;\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  \cf7 \strokec7 ToastViewport\cf4 \strokec4  \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 React\cf5 \strokec5 .\cf4 \strokec4 forwardRef\cf5 \strokec5 ((\{\cf4 \strokec4  className\cf5 \strokec5 ,\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 props \cf5 \strokec5 \},\cf4 \strokec4  ref\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 \
  \cf5 \strokec5 <\cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Viewport\cf4 \strokec4 \
    ref\cf5 \strokec5 =\{\cf4 \strokec4 ref\cf5 \strokec5 \}\cf4 \strokec4 \
    className\cf5 \strokec5 =\{\cf4 \strokec4 cn\cf5 \strokec5 (\cf4 \strokec4 \
      \cf6 \strokec6 'fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]'\cf5 \strokec5 ,\cf4 \strokec4 \
      className\cf5 \strokec5 ,\cf4 \strokec4 \
    \cf5 \strokec5 )\}\cf4 \strokec4 \
    \cf5 \strokec5 \{...\cf4 \strokec4 props\cf5 \strokec5 \}\cf4 \strokec4 \
  />\
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 ));\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 ToastViewport\cf5 \strokec5 .\cf4 \strokec4 displayName \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Viewport\cf5 \strokec5 .\cf4 \strokec4 displayName\cf5 \strokec5 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  toastVariants \cf5 \strokec5 =\cf4 \strokec4  cva\cf5 \strokec5 (\cf4 \strokec4 \
  \cf6 \strokec6 'data-[swipe=move]:transition-none group relative pointer-events-auto flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full data-[state=closed]:slide-out-to-right-full'\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf5 \strokec5 \{\cf4 \strokec4 \
    variants\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
      variant\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
        \cf2 \strokec2 default\cf5 \strokec5 :\cf4 \strokec4  \cf6 \strokec6 'bg-background border'\cf5 \strokec5 ,\cf4 \strokec4 \
        destructive\cf5 \strokec5 :\cf4 \strokec4 \
          \cf6 \strokec6 'group destructive border-destructive bg-destructive text-destructive-foreground'\cf5 \strokec5 ,\cf4 \strokec4 \
      \cf5 \strokec5 \},\cf4 \strokec4 \
    \cf5 \strokec5 \},\cf4 \strokec4 \
    defaultVariants\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
      variant\cf5 \strokec5 :\cf4 \strokec4  \cf6 \strokec6 'default'\cf5 \strokec5 ,\cf4 \strokec4 \
    \cf5 \strokec5 \},\cf4 \strokec4 \
  \cf5 \strokec5 \},\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 );\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf7 \strokec7 Toast\cf4 \strokec4  \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 React\cf5 \strokec5 .\cf4 \strokec4 forwardRef\cf5 \strokec5 ((\{\cf4 \strokec4  className\cf5 \strokec5 ,\cf4 \strokec4  variant\cf5 \strokec5 ,\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 props \cf5 \strokec5 \},\cf4 \strokec4  ref\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
  \cf2 \strokec2 return\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 \
    \cf5 \strokec5 <\cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Root\cf4 \strokec4 \
      ref\cf5 \strokec5 =\{\cf4 \strokec4 ref\cf5 \strokec5 \}\cf4 \strokec4 \
      className\cf5 \strokec5 =\{\cf4 \strokec4 cn\cf5 \strokec5 (\cf4 \strokec4 toastVariants\cf5 \strokec5 (\{\cf4 \strokec4  variant \cf5 \strokec5 \}),\cf4 \strokec4  className\cf5 \strokec5 )\}\cf4 \strokec4 \
      \cf5 \strokec5 \{...\cf4 \strokec4 props\cf5 \strokec5 \}\cf4 \strokec4 \
    />\
  \cf5 \strokec5 );\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 \});\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 Toast\cf5 \strokec5 .\cf4 \strokec4 displayName \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Root\cf5 \strokec5 .\cf4 \strokec4 displayName\cf5 \strokec5 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf7 \strokec7 ToastAction\cf4 \strokec4  \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 React\cf5 \strokec5 .\cf4 \strokec4 forwardRef\cf5 \strokec5 ((\{\cf4 \strokec4  className\cf5 \strokec5 ,\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 props \cf5 \strokec5 \},\cf4 \strokec4  ref\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 \
  \cf5 \strokec5 <\cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Action\cf4 \strokec4 \
    ref\cf5 \strokec5 =\{\cf4 \strokec4 ref\cf5 \strokec5 \}\cf4 \strokec4 \
    className\cf5 \strokec5 =\{\cf4 \strokec4 cn\cf5 \strokec5 (\cf4 \strokec4 \
      \cf6 \strokec6 'inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-destructive/30 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive'\cf5 \strokec5 ,\cf4 \strokec4 \
      className\cf5 \strokec5 ,\cf4 \strokec4 \
    \cf5 \strokec5 )\}\cf4 \strokec4 \
    \cf5 \strokec5 \{...\cf4 \strokec4 props\cf5 \strokec5 \}\cf4 \strokec4 \
  />\
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 ));\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 ToastAction\cf5 \strokec5 .\cf4 \strokec4 displayName \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Action\cf5 \strokec5 .\cf4 \strokec4 displayName\cf5 \strokec5 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf7 \strokec7 ToastClose\cf4 \strokec4  \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 React\cf5 \strokec5 .\cf4 \strokec4 forwardRef\cf5 \strokec5 ((\{\cf4 \strokec4  className\cf5 \strokec5 ,\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 props \cf5 \strokec5 \},\cf4 \strokec4  ref\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 \
  \cf5 \strokec5 <\cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Close\cf4 \strokec4 \
    ref\cf5 \strokec5 =\{\cf4 \strokec4 ref\cf5 \strokec5 \}\cf4 \strokec4 \
    className\cf5 \strokec5 =\{\cf4 \strokec4 cn\cf5 \strokec5 (\cf4 \strokec4 \
      \cf6 \strokec6 'absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600'\cf5 \strokec5 ,\cf4 \strokec4 \
      className\cf5 \strokec5 ,\cf4 \strokec4 \
    \cf5 \strokec5 )\}\cf4 \strokec4 \
    toast\cf5 \strokec5 -\cf4 \strokec4 close\cf5 \strokec5 =\cf6 \strokec6 ""\cf4 \strokec4 \
    \cf5 \strokec5 \{...\cf4 \strokec4 props\cf5 \strokec5 \}\cf4 \strokec4 \
  \cf5 \strokec5 >\cf4 \strokec4 \
    \cf5 \strokec5 <\cf7 \strokec7 X\cf4 \strokec4  className\cf5 \strokec5 =\cf6 \strokec6 "h-4 w-4"\cf4 \strokec4  />\
  \cf5 \strokec5 </\cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Close\cf5 \strokec5 >\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 ));\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 ToastClose\cf5 \strokec5 .\cf4 \strokec4 displayName \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Close\cf5 \strokec5 .\cf4 \strokec4 displayName\cf5 \strokec5 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf7 \strokec7 ToastTitle\cf4 \strokec4  \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 React\cf5 \strokec5 .\cf4 \strokec4 forwardRef\cf5 \strokec5 ((\{\cf4 \strokec4  className\cf5 \strokec5 ,\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 props \cf5 \strokec5 \},\cf4 \strokec4  ref\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 \
  \cf5 \strokec5 <\cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Title\cf4 \strokec4 \
    ref\cf5 \strokec5 =\{\cf4 \strokec4 ref\cf5 \strokec5 \}\cf4 \strokec4 \
    className\cf5 \strokec5 =\{\cf4 \strokec4 cn\cf5 \strokec5 (\cf6 \strokec6 'text-sm font-semibold'\cf5 \strokec5 ,\cf4 \strokec4  className\cf5 \strokec5 )\}\cf4 \strokec4 \
    \cf5 \strokec5 \{...\cf4 \strokec4 props\cf5 \strokec5 \}\cf4 \strokec4 \
  />\
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 ));\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 ToastTitle\cf5 \strokec5 .\cf4 \strokec4 displayName \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Title\cf5 \strokec5 .\cf4 \strokec4 displayName\cf5 \strokec5 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf7 \strokec7 ToastDescription\cf4 \strokec4  \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 React\cf5 \strokec5 .\cf4 \strokec4 forwardRef\cf5 \strokec5 ((\{\cf4 \strokec4  className\cf5 \strokec5 ,\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 props \cf5 \strokec5 \},\cf4 \strokec4  ref\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 \
  \cf5 \strokec5 <\cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Description\cf4 \strokec4 \
    ref\cf5 \strokec5 =\{\cf4 \strokec4 ref\cf5 \strokec5 \}\cf4 \strokec4 \
    className\cf5 \strokec5 =\{\cf4 \strokec4 cn\cf5 \strokec5 (\cf6 \strokec6 'text-sm opacity-90'\cf5 \strokec5 ,\cf4 \strokec4  className\cf5 \strokec5 )\}\cf4 \strokec4 \
    \cf5 \strokec5 \{...\cf4 \strokec4 props\cf5 \strokec5 \}\cf4 \strokec4 \
  />\
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 ));\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 ToastDescription\cf5 \strokec5 .\cf4 \strokec4 displayName \cf5 \strokec5 =\cf4 \strokec4  \cf7 \strokec7 ToastPrimitives\cf5 \strokec5 .\cf7 \strokec7 Description\cf5 \strokec5 .\cf4 \strokec4 displayName\cf5 \strokec5 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
  \cf7 \strokec7 Toast\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf7 \strokec7 ToastAction\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf7 \strokec7 ToastClose\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf7 \strokec7 ToastDescription\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf7 \strokec7 ToastProvider\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf7 \strokec7 ToastTitle\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf7 \strokec7 ToastViewport\cf5 \strokec5 ,\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 \};\cf8 \cb1 \strokec8 \
}