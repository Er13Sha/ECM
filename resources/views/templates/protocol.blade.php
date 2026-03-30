<?php

use App\Models\Employee;
use Carbon\Carbon;

$_monthsList = array(
    "1" => "Январь", "2" => "Февраль", "3" => "Март",
    "4" => "Апрель", "5" => "Май", "6" => "Июнь",
    "7" => "Июль", "8" => "Август", "9" => "Сентябрь",
    "10" => "Октябрь", "11" => "Ноябрь", "12" => "Декабрь");


$executor = [
    'name' => 'Сарсенбай Е.Н.',
    'middlename' => '',
    'prof' => 'Председатель'
];
$manager = [
    'name' => '',
    'middlename' => '',
];

if ($data['executor']) {
    if (Employee::find($data['executor'])->middlename != '' || Employee::find($data['executor'])->middlename != null) {
        $executor['middlename'] = mb_substr(Employee::find($data['executor'])->middlename, 0, 1) . '.';
    }
    $executor['name'] = Employee::find($data['executor'])->lastname . ' ' . mb_substr(Employee::find($data['executor'])->firstname, 0, 1) . '.' . $executor['middlename'];
    $executor['prof'] = Employee::find($data['executor'])->profession['name'];
}

if ($data['manager']) {
    if (Employee::find($data['manager'])->middlename != '' || Employee::find($data['manager'])->middlename != null) {
        $manager['middlename'] = mb_substr(Employee::find($data['manager'])->middlename, 0, 1) . '.';
    }
    $manager['name'] = Employee::find($data['manager'])->lastname . ' ' . mb_substr(Employee::find($data['manager'])->firstname, 0, 1) . '.' . $manager['middlename'];
}
?>

    <!DOCTYPE html>
<html>

<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <meta charset="utf-8">
    <style>
        body {
            font-family: "DeJaVu Sans";
        }
    </style>
</head>

<body>

<div style="margin: 0 auto;">

    <h2 style="text-align: center; font-size: 18px;">ПРОТОКОЛ <br> аппаратного совещания  «App»</h2>

    <br>

    <table style="width: 100%;font-size: 16px;">
        <tr>
            <td style="width: 33.3%;font-size: 14px">г. Астана</td>
            <td style="width: 33.3%; text-align:center;font-size: 14px">№ {{ $data['id'] }}</td>
            <td style="width: 33.3%; text-align:right;font-size: 14px">{{ date('d', $data['date']) }} {{ $_monthsList[date('n', $data['date'])] }} {{ date('Y', $data['date']) }}
                года
            </td>
        </tr>
    </table>

    <br>
    <table style="font-size: 14px; width: 100%" class="row">
        <tr>
            <td>Председательствовал:</td>
            <td style="text-align:right;">{{ $executor['name'] }}:<br> {{ $executor['prof'] }}</td>
        </tr>
    </table>
    <br>

    <table style="font-size: 14px; width: 100%;" class="row">
        <tr>
            <td style="width: 260px;">Присутствовали:</td>
            <td style="text-align:right;">
                @if(count(json_decode($data['present_employees'])) > 0)
                    @foreach(json_decode($data['present_employees']) as $id)
                        @if(Employee::find($id))
                            {{ Employee::find($id)->lastname. ' '. mb_substr(Employee::find($id)->firstname, 0,1).'.'. ((Employee::find($id)->middlename != '' || Employee::find($id)->middlename != null) ? mb_substr(Employee::find($id)->middlename, 0,1).'.' : '') }}{{ (array_slice(json_decode($data['present_employees']), -1)[0] !== $id) ? ', ' : '' }}
                        @endif
                    @endforeach
                @endif
            </td>
        </tr>
    </table>
    <br>
    <table style="font-size: 14px; width: 100%" class="row">
        <tr>
            <td style="width: 260px;">Отсутствовал(-и):</td>
            <td style="text-align:right;">
                @if(count(json_decode($data['absent_employees'])) > 0)
                    @foreach(json_decode($data['absent_employees']) as $id)
                        @if(Employee::find($id))
                            {{ Employee::find($id)->lastname. ' '. mb_substr(Employee::find($id)->firstname, 0,1).'.'. ((Employee::find($id)->middlename != '' || Employee::find($id)->middlename != null) ? mb_substr(Employee::find($id)->middlename, 0,1).'.' : '') }}{{ (array_slice(json_decode($data['absent_employees']), -1)[0] !== $id) ? ', ' : '' }}
                        @endif
                    @endforeach
                @endif
            </td>
        </tr>
    </table>
    <br>
    <div style="font-size: 14px; text-align: center; font-style: italic">
        Председателем Правления, с участиям заместителей Председателя Правления, членов Правления, Управляющих директоров заслушаны  директора структурных подразделений о проделанной работе в течение отчетной недели, проблемные вопросы связанные с работой по результатом которого даны следующие поручения:
    </div>
    <div style="text-indent: 2em; font-size: 14px;text-align: justify">
        @foreach(json_decode($data['messages']) as $item)
            <p style="margin-bottom: 0">
                {{ $item->description }}
                (Ответственный(ые):
                @if(isset($item->employees))
                    @if(count(json_decode($item->employees)) > 0)
                        @foreach(json_decode($item->employees) as $id)
                            @if(Employee::find($id))
                                {{ Employee::find($id)->lastname. ' '. mb_substr(Employee::find($id)->firstname, 0,1).'.'. ((Employee::find($id)->middlename != '' || Employee::find($id)->middlename != null) ? mb_substr(Employee::find($id)->middlename, 0,1).'.' : '') }}{{ (array_slice(json_decode($item->employees), -1)[0] !== $id) ? ', ' : '' }}
                            @endif
                        @endforeach
                    @endif
                @endif
                )
            </p>
        @endforeach

    </div>

    <br>
    <br>

    <table style="font-size: 14px; width: 100%">
        <tr>
            <td>{{ $executor['prof'] }}<br>  «App»
                <br>
                <br>
                Менеджер секретариата Председателя <br> Правления  «App»
            </td>
            <td style="text-align:left;font-size: 14px; width: 160px">
                {{ $executor['name'] }}
                <br>
                <br>{{ $manager['name'] }}
            </td>
        </tr>
    </table>

</div>

</body>

</html>
