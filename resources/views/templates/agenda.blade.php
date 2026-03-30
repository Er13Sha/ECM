<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Excel</title>
</head>
<body>
<table style="border-collapse: collapse;overflow:wrap;font-size: 0.9em">
    <thead>
    <tr>
        <td><b>Отчет к Аппаратному совещанию {{ date('Y-m-d', $date) }}</b></td>
    </tr>
    <tr>
        <td><b>СП</b></td>
        <td><b>Сотрудник</b></td>
        <td><b>Выполненные задачи за прошедшую неделю</b></td>
        <td><b>Задачи в работе на<br> предстоящую неделю</b></td>
        <td><b>Проблемные вопросы для<br> обсуждения</b></td>
    </tr>
    </thead>

    <tbody>
    @foreach($items as $item)
        <tr>
            <td>
                @if($item['parent'] === 1)
                    <b>{{ $item[0] }}</b>
                @else
                    {{ $item[5] }}
                @endif
                <br>
            </td>
            <td>
                @if($item['parent'] === 1)
                    <b>{{ $item[6] }}</b>
                @else
                    {{ $item[0] }}
                <br>
                    {{ $item[6] }}
                @endif
                <br>
            </td>
            <td class="text-center">
                @foreach($item[1] as $key => $desc1)
                    {{ $desc1 }}<br>
                @endforeach
            </td>
            <td class="text-center">
                @foreach($item[2] as $key => $desc1)
                    {{ $desc1 }}<br>
                @endforeach
            </td>
            <td class="text-center">
                @foreach($item[3] as $key => $desc1)
                    {{ $desc1 }}<br>
                @endforeach
            </td>
        </tr>
    @endforeach

    </tbody>
</table>

</body>
</html>
