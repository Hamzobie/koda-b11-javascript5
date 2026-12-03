### Flowchart Hitung nilai dengan proses max min average

```mermaid
flowchart TB
str@{shape: sm-circ, label: start}
in@{shape: lean-r, label: "arr[]"}
max@{shape: lean-r, label: "max=arr[0]"}
min@{shape: lean-r, label: "min=arr[0]"}
average@{shape: lean-r, label: "average=0"}
i@{shape: lean-r, label: "i=0"}
ip@{shape: rect, label : i++}
l1@{shape: diamond, label: "i< arr.length"}
con@{shape: diamond, label: "arr[i]>max"}
con2@{shape: diamond, label: "min>arr[i]"}
pmax@{shape: rect, label: "max = arr[i]"}
pmin@{shape: rect, label: "min = arr[i]"}
laverage@{shape: rect, label: "average+=arr[i]"}
paverage@{shape: rect, label: "average= average/arr.length"}
out@{shape: lean-r, label: "max, min, average"}
stp@{shape: framed-circle, label: stop}

str--->in--->max--->min--->average--->i--->l1--true-->con--true-->pmax--->laverage
con--false-->con2--true-->pmin--->laverage--->ip--->l1--false-->paverage--->out--->stp
con2--false-->laverage


```