<?php

namespace App\Enums;

enum ClientStatus: string
{
    case Lead = 'lead';
    case Active = 'active';
    case AtRisk = 'at_risk';
    case Won = 'won';
}
